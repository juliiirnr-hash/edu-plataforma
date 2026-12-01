# Proposal

## Why

El proyecto actual solo tiene documentación (Knowledge Base, Discovery, Roadmap) pero no tiene código ejecutable. Necesitamos establecer la base técnica del frontend antes de poder implementar las features pedagógicas (theory panel, quiz, lab con Monaco, etc.). Este change crea la estructura fundamental: proyecto Vite + React + TypeScript, configuración de Tailwind CSS en modo oscuro, path aliases, y las dependencias base necesarias.

## What Changes

- Crear estructura de carpetas `edu-platform/frontend/` y `edu-platform/backend/` (monorepo simple)
- Inicializar proyecto Vite + React + TypeScript en `edu-platform/frontend/`
- Configurar Tailwind CSS con modo oscuro hardcoded (no configurable)
- Configurar TypeScript path aliases: `@/` → `src/`
- Configurar `tsconfig.json` con `strict: true`
- Instalar dependencias base: react-router-dom, @monaco-editor/react, react-markdown, zod, @noeg/uselocalstorage
- Crear estructura de directorios en `src/`: components/, hooks/, services/, schemas/, types/
- Crear esqueleto de backend en `edu-platform/backend/` (solo carpeta + package.json básico, sin implementación - C-18 hace lo real)

## Capabilities

### New Capabilities
- `frontend-foundation`: Configuración base del frontend (Vite, React, TypeScript, Tailwind)

### Modified Capabilities
- Ninguna - este es un change de setup/infraestructura, no modifica comportamiento existente

## Impact

- **Nuevo código**: Todo el código del frontend se creará en `edu-platform/frontend/`
- **Dependencias**: Se instalarán 6 paquetes npm (@monaco-editor/react, react-markdown, zod, @noeg/uselocalstorage, react-router-dom, react-dom)
- **Backend**: Solo esqueleto, sin código funcional (C-18 implementará el backend real)
- **Archivos de configuración**: vite.config.ts, tsconfig.json, tailwind.config.js, package.json
- **Estructura de carpetas**: Nuevas carpetas `edu-platform/`, `edu-platform/frontend/`, `edu-platform/backend/`
