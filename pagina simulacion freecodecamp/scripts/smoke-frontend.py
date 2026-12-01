"""Smoke visual del frontend: dashboard + curso real, desktop y movil.

Uso (desde la raiz del repo):
  python scripts/smoke-frontend.py --url http://localhost:5174
"""
import argparse
import sys
from playwright.sync_api import sync_playwright

CHECKS = []


def check(name, cond):
    CHECKS.append((name, bool(cond)))
    print(f"[{'OK' if cond else 'FAIL'}] {name}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--url', default='http://localhost:5174')
    parser.add_argument('--out', default='scripts/smoke-shots')
    args = parser.parse_args()

    import os
    os.makedirs(args.out, exist_ok=True)
    failures = 0

    import json
    with open('edu-platform/frontend/public/content/bd1-mysql.json', encoding='utf-8') as f:
        bd1_course = json.load(f)
    units_count = len(bd1_course.get('units', []))

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # Desktop: dashboard con cursos reales
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.goto(args.url + '/', wait_until='networkidle')
        page.wait_for_timeout(1500)
        check('dashboard lista bd1', page.get_by_text('Bases de Datos 1 - MySQL').count() > 0)
        check('dashboard lista bd2', page.get_by_text('Bases de Datos 2', exact=False).count() > 0)
        page.screenshot(path=f'{args.out}/dashboard-desktop.png')

        # Desktop: curso real con sidebar + paneles
        page.goto(args.url + '/course/bd1-mysql/unit-1', wait_until='networkidle')
        page.wait_for_timeout(2500)
        check('header EduPlatform', page.get_by_text('EduPlatform').count() > 0)
        check('sidebar con unidad real', page.get_by_text('Introducción a Bases de Datos').count() > 0)
        check('theory con contenido real', page.get_by_text('Introducción', exact=False).count() > 0)
        page.screenshot(path=f'{args.out}/course-desktop.png')

        # Movil: sidebar oculto + hamburguesa visible + paneles apilados
        mob = browser.new_page(viewport={'width': 375, 'height': 800})
        mob.goto(args.url + '/course/bd1-mysql/unit-1', wait_until='networkidle')
        mob.wait_for_timeout(1500)
        visible_sidebar = mob.locator('aside:visible').filter(has_text='UNIDADES')
        check('sidebar oculto en movil', visible_sidebar.count() == 0)
        burger = mob.get_by_role('button', name='Toggle sidebar')
        check('hamburguesa visible en movil', burger.count() > 0 and burger.first.is_visible())
        mob.screenshot(path=f'{args.out}/course-mobile.png')
        burger.first.click()
        mob.wait_for_timeout(500)
        check('overlay abre sidebar en movil', visible_sidebar.count() > 0)
        mob.screenshot(path=f'{args.out}/course-mobile-open.png')

        # Quiz aprobado marca la unidad en vivo (progreso cableado)
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
        qp = ctx.new_page()
        qp.goto(args.url + '/course/bd1-mysql/unit-1', wait_until='networkidle')
        qp.wait_for_timeout(1500)
        radios = qp.locator('input[type="radio"]')
        radios.first.check()
        qp.screenshot(path=f'{args.out}/quiz-selected.png')
        qp.get_by_role('button', name='Verificar').first.click()
        qp.wait_for_timeout(500)
        check('quiz aprobado muestra Correcto', qp.get_by_text('Correcto').count() > 0)
        check('sidebar muestra check en vivo',
              qp.locator('aside:visible svg.text-green-500').count() > 0)
        qp.reload(wait_until='networkidle')
        qp.wait_for_timeout(1500)
        check('check persiste al recargar',
              qp.locator('aside:visible svg.text-green-500').count() > 0)
        qp.screenshot(path=f'{args.out}/quiz-complete.png')
        ctx.close()

        # Examen inexistente muestra error descriptivo
        ctx3 = browser.new_context(viewport={'width': 1440, 'height': 900})
        ep = ctx3.new_page()
        ep.goto(args.url + '/course/bd1-mysql/exam/nope', wait_until='networkidle')
        ep.wait_for_timeout(1500)
        check('examen inexistente muestra error', ep.get_by_text('No se pudo cargar el examen').count() > 0)
        ep.screenshot(path=f'{args.out}/exam-error.png')
        ctx3.close()

        # Bloqueo: intentar entrar a unidad 4 sin aprobar parcial 1
        if units_count >= 4:
            bp = browser.new_page(viewport={'width': 1440, 'height': 900})
            bp.goto(args.url + '/course/bd1-mysql/unit-4', wait_until='networkidle')
            bp.wait_for_timeout(1500)
            check('unidad 4 bloqueada sin parcial 1', bp.get_by_text('Debes aprobar Examen Parcial 1 para continuar').count() > 0)
            bp.screenshot(path=f'{args.out}/unit4-blocked.png')
            bp.close()
        else:
            check('unidad 4 bloqueada sin parcial 1 (skip: curso sin 4 unidades)', True)

        browser.close()

    failures = sum(1 for _, ok in CHECKS if not ok)
    print(f'{len(CHECKS) - failures}/{len(CHECKS)} checks OK')
    sys.exit(1 if failures else 0)


if __name__ == '__main__':
    main()
