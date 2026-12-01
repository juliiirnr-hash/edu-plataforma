# Tasks

## 1. Estructura de Carpetas

- [x] 1.1 Crear carpeta `edu-platform/` en la raíz del proyecto y verificar que existe
- [x] 1.2 Crear carpeta `edu-platform/frontend/` y verificar que existe
- [x] 1.3 Crear carpeta `edu-platform/backend/` y verificar que existe

## 2. Inicializar Proyecto Vite + React + TypeScript

- [x] 2.1 Ejecutar `npm create vite@latest frontend -- --template react-ts` dentro de `edu-platform/` y verificar que la estructura Vite se crea correctamente
- [x] 2.2 Verificar que `edu-platform/frontend/package.json` existe con las dependencias base de Vite + React + TypeScript

## 3. Configurar TypeScript (strict mode y path aliases)

- [x] 3.1 Modificar `edu-platform/frontend/tsconfig.json` para setear `strict: true` y verificar que no hay errores de configuración
- [x] 3.2 Modificar `edu-platform/frontend/tsconfig.json` para agregar path alias `@/*` apuntando a `./src/*` y verificar que el JSON es válido
- [x] 3.3 Instalar `vite-tsconfig-paths` como devDependency y verificar que la instalación es exitosa
- [x] 3.4 Modificar `edu-platform/frontend/vite.config.ts` para importar y usar `tsconfigPaths` y verificar que no hay errores de importación

## 4. Configurar Tailwind CSS (modo oscuro hardcoded)

- [x] 4.1 Instalar Tailwind CSS y dependencias (`tailwindcss postcss autoprefixer`) como devDependencies y verificar que la instalación es exitosa
- [x] 4.2 Ejecutar `npx tailwindcss init -p` en `edu-platform/frontend/` y verificar que se crean `tailwind.config.js` y `postcss.config.js`
- [x] 4.3 Modificar `tailwind.config.js` para configurar content paths y dark mode hardcoded (`darkMode: 'class'` pero forzado a dark en la config global) y verificar que la config es válida
- [x] 4.4 Modificar `edu-platform/frontend/src/index.css` para agregar las directivas Tailwind (@tailwind base, components, utilities) y verificar que el archivo compila sin errores
- [x] 4.5 Configurar Tailwind para usar colores dark mode por default (agregar configuración de colores dark en theme) y verificar que el config es válido

## 5. Instalar Dependencias Base

- [x] 5.1 Instalar `react-router-dom` como dependency y verificar que la instalación es exitosa
- [x] 5.2 Instalar `@monaco-editor/react` como dependency y verificar que la instalación es exitosa
- [x] 5.3 Instalar `react-markdown` como dependency y verificar que la instalación es exitosa
- [x] 5.4 Instalar `zod` como dependency y verificar que la instalación es exitosa
- [x] 5.5 Instalar `@noeg/uselocalstorage` como dependency y verificar que la instalación es exitosa
- [x] 5.6 Ejecutar `npm install` en `edu-platform/frontend/` y verificar que todas las dependencias se instalan sin errores

## 6. Crear Estructura de Directorios src/

- [x] 6.1 Crear carpeta `edu-platform/frontend/src/components/` y verificar que existe
- [x] 6.2 Crear carpeta `edu-platform/frontend/src/hooks/` y verificar que existe
- [x] 6.3 Crear carpeta `edu-platform/frontend/src/services/` y verificar que existe
- [x] 6.4 Crear carpeta `edu-platform/frontend/src/schemas/` y verificar que existe
- [x] 6.5 Crear carpeta `edu-platform/frontend/src/types/` y verificar que existe

## 7. Crear Esqueleto de Backend

- [x] 7.1 Crear `edu-platform/backend/package.json` con contenido básico (name, version, scripts básicos) y verificar que el JSON es válido
- [x] 7.2 Crear carpeta `edu-platform/backend/src/` vacía y verificar que existe
- [x] 7.3 Verificar que no hay código funcional implementado en backend (solo esqueleto)

## 8. Verificación Final

- [x] 8.1 Ejecutar `npm run dev` en `edu-platform/frontend/` y verificar que el servidor de desarrollo inicia sin errores
- [x] 8.2 Verificar que TypeScript compila sin errores (`npx tsc --noEmit`)
- [x] 8.3 Verificar que path alias `@/` funciona creando un archivo de prueba con import y ejecutando TypeScript check
- [x] 8.4 Verificar que Tailwind CSS se aplica (puede ser manual: agregar una clase Tailwind a un componente y verificar que los estilos se aplican en el navegador)
