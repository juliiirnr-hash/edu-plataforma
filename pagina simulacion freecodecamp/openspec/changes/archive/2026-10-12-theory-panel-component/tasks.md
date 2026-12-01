# Tasks

## 1. Dependencias y configuración

- [x] 1.1 Instalar `remark-gfm`, `rehype-highlight`, `@tailwindcss/typography` e importar el tema oscuro de highlight.js en `src/index.css`, y verificar que `npx vite build` compila sin errores
- [x] 1.2 Registrar el plugin typography en `tailwind.config.js` y verificar que las clases `prose prose-invert` generan CSS en el bundle

## 2. Renderizado rico en TheoryPanel

- [x] 2.1 Cablear `remarkGfm` + `rehypeHighlight` en `TheoryPanel.tsx` manteniendo placeholder y scroll independiente, y verificar con contenido de prueba que tablas y bloques SQL se renderizan con highlight
- [x] 2.2 Verificar que HTML crudo en el Markdown no se ejecuta (test o prueba manual con `<script>`/`<img onerror>` en contenido de prueba)

## 3. Integración y verificación

- [x] 3.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 3.2 Verificación manual en navegador con unidad real (`bd1-mysql` Markdown): tipografía legible, código SQL con highlight, tablas correctas en modo oscuro
