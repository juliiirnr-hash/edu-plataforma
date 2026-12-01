# Design: theory-panel-component

## Context

Ver `proposal.md` (Why). Estado actual: `TheoryPanel.tsx` usa `react-markdown` v10 sin plugins; clases `prose` muertas; `tailwind.config.js` sin plugins; `index.css` con `@tailwind` directives (v3). Markdown real ya fluye desde `loadUnit` (C-05).

## Goals / Non-Goals

- Goals: renderizado rico (highlight + GFM + tipografía) con el mínimo wiring posible.
- Non-Goals: TOC, scroll-spy, modo claro, HTML embebido, Monaco (Fase 3), quizzes (3.2).

## Decisions

- **`remark-gfm` para tablas/task-lists:** estándar de facto con `react-markdown` (`remarkPlugins={[remarkGfm]}`). Alternativa (parseo manual de tablas): descartada, reinventar GFM no tiene sentido.
- **`rehype-highlight` para highlighting:** detección automática de lenguaje, sin registrar lenguajes a mano (`rehypePlugins={[rehypeHighlight]}`). Tema oscuro vía CSS de `highlight.js` (p. ej. `github-dark`) importado en `index.css`. Alternativa (Prism + `rehype-prism-plus`): descartada, exige registro explícito de lenguajes y más CSS.
- **`@tailwindcss/typography` para tipografía:** activa las clases `prose prose-invert` ya presentes; configuración `darkMode: 'class'` existente es compatible (prose-invert es explícito, no depende del modo). Alternativa (CSS manual para h1/p/code/pre/table): descartada, duplica lo que el plugin resuelve y probado.
- **Sin `rehype-raw`:** decisión de seguridad — el HTML crudo no se renderiza y no hace falta pipeline de sanitizado. Si un curso futuro necesita HTML embebido, será un change aparte con DOMPurify.
- **Orden de plugins:** `remarkGfm` en remark, `rehypeHighlight` en rehype; no se tocan otros plugins. El `article.prose` existente se mantiene como contenedor.

## Risks / Trade-offs

- [Risk] Tema `github-dark` de highlight.js puede chocar con variables del modo oscuro propio → Mitigación: el bloque `pre` ya vive en panel `bg-slate-900`; si hay choque visual se sobrescribe el fondo de `pre` en `index.css` con una regla puntual.
- [Risk] `@tailwindcss/typography` v0.5.x con Tailwind v3.4 → Mitigación: es la combinación soportada (typography 0.5 requiere Tailwind ≥3); fijar versión `^0.5.15`.
- [Risk] Bundle crece (~30-50 kB por highlight.js core + GFM) → Mitigación: aceptable para el panel central; `rehype-highlight` solo incluye lenguajes comunes por default.

## Migration Plan

Aditivo: 3 dependencias + wiring en un componente + 1 import CSS + 1 plugin en config. Rollback: desinstalar y revertir `TheoryPanel.tsx`. Sin migración de datos.

## Open Questions

Ninguna.
