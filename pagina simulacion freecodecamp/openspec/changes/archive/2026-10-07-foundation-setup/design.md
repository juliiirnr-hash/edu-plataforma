# Design

## Context

El proyecto actualmente solo tiene documentación (Knowledge Base, Discovery, Roadmap) pero no código ejecutable. Necesitamos establecer la base técnica del frontend antes de implementar features pedagógicas. El workspace actual tiene openspec/, knowledge-base/, archivos_cursos/, etc. en la raíz - se mantendrá así (ver decisión #5).

Ver propuesta completa en proposal.md - Why.

## Goals / Non-Goals

**Goals:**
- Crear estructura base `edu-platform/` con frontend y backend (monorepo simple)
- Configurar Vite + React + TypeScript con strict mode
- Configurar Tailwind CSS en modo oscuro hardcoded
- Configurar path aliases `@/` → `src/`
- Instalar dependencias base para features futuras (Monaco, React Markdown, Zod, localStorage)
- Crear esqueleto de backend (sin implementación funcional)

**Non-Goals:**
- Implementar features pedagógicas (theory panel, quiz, lab) - esos son C-06, C-07, C-08
- Implementar backend funcional - eso es C-18
- Configurar tema light/dark configurable - es hardcoded dark mode
- Configurar CI/CD o deployment - fuera de scope

## Decisions

### 1. Monorepo Simple (frontend + backend en mismo repo)

**Decisión:** Mantener frontend y backend en el mismo repo bajo `edu-platform/`.

**Racional:**
- Proyecto pequeño/mediano, no hay equipos separados
- Fase 1 es 100% client-side, backend solo se usa en Fase 2
- Coordinación simple: un solo repo, un solo PR para cambios que afectan ambos
- El contenido (JSON cursos) vive con el código, lo cual tiene sentido

**Alternativas consideradas:**
- Separar en dos repos (frontend y backend): Descartado porque añade overhead (dos CI/CD, dos releases) sin beneficio claro para este tamaño de proyecto

### 2. Backend Solo Esqueleto en C-01

**Decisión:** C-01 crea solo la carpeta `edu-platform/backend/` con package.json básico, sin implementación funcional.

**Racional:**
- CHANGES.md tiene C-18 dedicado a "backend-foundation" - sugiere que ahí se hace lo real
- C-01 ya tiene mucho scope (Vite + React + Tailwind + configs + estructura)
- Mejor separación: C-01 prepara el terreno, C-18 lo implementa cuando sea necesario

**Alternativas consideradas:**
- Implementar backend completo en C-01: Descartado porque haría C-18 redundante y sobrecarga C-01

### 3. Path Aliases `@/` Simple

**Decisión:** Usar `@/` como alias único apuntando a `src/`.

**Racional:**
- Proyecto de tamaño medio - no necesitamos aliases granulares
- `@/components/Button` es más corto que `@ui/Button`
- Es la convención default de Vite + React (vite-tsconfig-paths)
- Menos configuración mental

**Alternativas consideradas:**
- Aliases granulares (`@app/`, `@lib/`, `@ui/`): Descartado porque no hay necesidad de boundaries explícitas en este tamaño de proyecto

### 4. Tailwind Modo Oscuro Hardcoded

**Decisión:** Configurar Tailwind en modo oscuro hardcoded, sin toggle configurable.

**Racional:**
- AGENTS.md especifica "SIEMPRE modo oscuro como default (inspirado en freeCodeCamp)"
- freeCodeCamp es siempre dark mode - la plataforma sigue ese diseño
- Menos complejidad: no manejar preferencias, no temas, no toggles
- Más fácil mantener: un solo theme, un solo set de tokens

**Alternativas consideradas:**
- Configurable (dark/light con preferencia del sistema): Descartado porque no hay requisito de accesibilidad o feedback de usuarios que lo justifique

### 5. Workspace Layout - Mantener en Raíz

**Decisión:** Mantener openspec/, knowledge-base/, archivos_cursos/ en la raíz, no mover a docs/.

**Racional:**
- Estos archivos SON parte del proyecto, no son "docs" externos
- knowledge-base/ es la arquitectura del proyecto - vive con el código
- archivos_cursos/ es el contenido de los cursos - es data, no documentación
- openspec/ es el workflow de cambios - parte del proceso de desarrollo

**Alternativas consideradas:**
- Mover todo a docs/: Descartado porque convertiría这些东西 en "cosa secundaria" cuando son centrales al proyecto

## Risks / Trade-offs

**Risks:**
- [Risk] Monorepo puede volverse complejo si el proyecto escala mucho
  → Mitigation: Si el proyecto escala significativamente, se puede separar en dos repos en el futuro (refactor de bajo riesgo)

- [Risk] Modo oscuro hardcoded puede limitar accesibilidad
  → Mitigation: Si hay feedback de usuarios que necesitan light mode, se puede agregar toggle después (no bloquea diseño actual)

- [Risk] Path alias simple puede volverse insuficiente si el proyecto crece mucho
  → Mitigation: Se pueden agregar aliases granulares en el futuro (@lib, @ui) sin breaking changes

**Trade-offs:**
- Monorepo: ✅ Coordinación simple, ❌ Build más complejo si escala
- Backend esqueleto: ✅ C-01 más enfocado, ❌ C-18 debe crear todo desde cero
- Modo oscuro hardcoded: ✅ Más simple, ❌ Menos flexible para usuarios
- Workspace en raíz: ✅ Todo accesible, ❌ Raíz más ocupada

## Migration Plan

No aplica - este es un change de setup desde cero, no hay migración desde código existente.

## Open Questions

Ninguna - todas las decisiones relevantes para el setup se resolvieron en explore mode.
