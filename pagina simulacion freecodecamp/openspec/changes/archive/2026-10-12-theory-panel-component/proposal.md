# Proposal

## Why

TheoryPanel ya recibe el Markdown real de cada unidad (C-05), pero lo renderiza con `react-markdown` pelado: sin syntax highlighting, sin soporte de tablas GFM, y con clases `prose prose-invert` muertas (`@tailwindcss/typography` no instalado). Para contenido pedagógico denso (SQL + tablas + código) la lectura actual es pobre y no cumple ROADMAP 3.1.

## What Changes

- Renderizado Markdown completo en `TheoryPanel`: `remark-gfm` (tablas, task-lists, strikethrough), `rehype-highlight` (highlight automático por lenguaje con tema oscuro) y `@tailwindcss/typography` (tipografía legible con `prose prose-invert`).
- Estilos de código inline y bloques adaptados al modo oscuro global.
- Sin `rehype-raw`: el HTML crudo sigue sin renderizarse, por lo que no se necesita sanitizador adicional (XSS cubierto por default de `react-markdown` v10).
- Scroll independiente y placeholder de panel vacío se preservan sin cambios.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `frontend-foundation`: el requisito "TheoryPanel para contenido Markdown" pasa de renderizado básico a renderizado rico (highlight, GFM, tipografía).

## Impact

- Afecta: `TheoryPanel.tsx`, `index.css` (import del tema highlight), `tailwind.config.js` (plugin typography), `package.json` (3 dependencias nuevas).
- Sin cambios de rutas, servicios ni esquemas. Sin **BREAKING**.
