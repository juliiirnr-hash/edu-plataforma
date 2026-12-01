# Spec Delta

## Purpose

Establece la configuración base del frontend (Vite, React, TypeScript, Tailwind) para soportar el desarrollo de la plataforma educativa.

## ADDED Requirements

### Requirement: Proyecto Vite + React + TypeScript inicializado
El sistema SHALL tener un proyecto Vite con React 18+ y TypeScript configurado en `edu-platform/frontend/`.

#### Scenario: Proyecto inicializado correctamente
- **WHEN** se ejecuta `npm run dev` en `edu-platform/frontend/`
- **THEN** el servidor de desarrollo inicia sin errores
- **AND** la aplicación React renderiza en el navegador

### Requirement: TypeScript strict mode habilitado
El sistema SHALL tener `tsconfig.json` con `strict: true` habilitado.

#### Scenario: Compilación TypeScript estricta
- **WHEN** se compila el proyecto con TypeScript
- **THEN** cualquier tipo `any` causa error de compilación
- **AND** todas las variables deben tener tipos explícitos o inferidos

### Requirement: Path aliases configurados
El sistema SHALL tener path aliases configurados con `@/` apuntando a `src/`.

#### Scenario: Import con path alias funciona
- **WHEN** se importa un componente usando `@/components/Button`
- **THEN** TypeScript resuelve la importación correctamente
- **AND** no hay errores de "module not found"

### Requirement: Tailwind CSS configurado en modo oscuro
El sistema SHALL tener Tailwind CSS configurado con modo oscuro hardcoded por default.

#### Scenario: Tailwind modo oscuro aplica
- **WHEN** se renderiza un componente con clases Tailwind
- **THEN** las clases se aplican en modo oscuro
- **AND** no hay toggle de tema configurable

### Requirement: Dependencias base instaladas
El sistema SHALL tener las siguientes dependencias instaladas: react-router-dom, @monaco-editor/react, react-markdown, zod, @noeg/uselocalstorage.

#### Scenario: Dependencias disponibles en package.json
- **WHEN** se lee `package.json`
- **THEN** todas las dependencias base están listadas
- **AND** `npm install` las instala sin errores

### Requirement: Estructura de directorios creada
El sistema SHALL tener la siguiente estructura en `src/`: components/, hooks/, services/, schemas/, types/.

#### Scenario: Directorios existen
- **WHEN** se lista el contenido de `src/`
- **THEN** existen las carpetas components/, hooks/, services/, schemas/, types/

### Requirement: Backend esqueleto creado
El sistema SHALL tener una carpeta `edu-platform/backend/` con package.json básico, sin implementación funcional.

#### Scenario: Backend folder existe
- **WHEN** se verifica `edu-platform/backend/`
- **THEN** la carpeta existe
- **AND** contiene package.json básico
- **AND** no hay código funcional implementado
