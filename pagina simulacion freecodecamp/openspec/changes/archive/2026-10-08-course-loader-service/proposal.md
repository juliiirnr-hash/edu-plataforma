# Proposal

## Why

El MVP necesita un servicio centralizado para cargar contenido de cursos desde archivos JSON. Actualmente no existe este servicio, lo que bloquea la implementación de la Fase 2 del ROADMAP (Content Infrastructure). El servicio debe cargar, validar y cachear contenido de cursos para que componentes de UI puedan acceder a datos tipados de forma segura.

## What Changes

- Crear servicio `contentService.ts` en `frontend/src/services/`
- Implementar carga dinámica de JSON via `fetch()` (no static imports)
- Implementar cache en memoria por sesión para cursos cargados
- Integrar validación Zod existente (`json-schema-validation` spec)
- Crear estructura de archivos: `public/courses.json` (registro maestro) y `content/*.json` (cursos individuales)
- Configurar Vite para servir archivos JSON como assets estáticos

## Capabilities

### New Capabilities
- `content-loader-service`: Servicio que carga, valida y cachea contenido de cursos desde archivos JSON en runtime, proporcionando acceso a datos tipados para componentes de UI.

### Modified Capabilities
- `json-schema-validation`: Este spec ya define los schemas Zod y requisitos de validación. El course-loader-service CONSUME esta capability pero no la modifica. No se requiere delta spec.

## Impact

- **Frontend**: Nuevo servicio que será consumido por componentes de teoría, quizzes y laboratorios
- **Configuración**: Requiere mover/vincular archivos JSON a `public/` o configurar `assets/` en Vite
- **API interna**: Introduce nuevas funciones `loadCourses()`, `loadCourse(id)`, `loadUnit(courseId, unitId)` que reemplazarán acceso directo a JSON
- **Dependencias**: Usa fetch API nativo, Zod para validación (ya instalado), y Map para cache
