# Proposal

## Why

El Dashboard actual (`Dashboard.tsx`) es mínimo: lista cursos sin filtros, sin indicadores de progreso y no cumple con el diseño de registro maestro especificado en CHANGES.md §2.5. Además, `courses.json` no existe, lo que causa que `contentService.loadCourses()` falle. Esto bloquea la experiencia de descubrimiento de cursos y no permite a los usuarios ver su progreso en un solo lugar.

## What Changes

- Crear `content/courses.json` como registro maestro de cursos con metadata ligera (id, título, file, categoría, nivel)
- Mejorar `Dashboard.tsx` para:
  - Agregar filtros por categoría (database, frontend, backend) y dificultad (beginner, intermediate, advanced)
  - Mostrar indicadores de progreso por curso (usando `progressService`)
  - Cards más ricas con descripción, horas estimadas y categoría
  - Estado visual para cursos no iniciados, en progreso y completados
- Configurar Vite para copiar `courses.json` al directorio de build (`public/`)
- Actualizar CourseRegistrySchema si es necesario para incluir nuevos campos de metadata

## Capabilities

### New Capabilities
- `course-catalog-dashboard`: Capacidad de descubrir y filtrar cursos con indicadores de progreso individual por curso

### Modified Capabilities
- Ninguna - no se modifican requisitos de specs existentes, solo se implementa nueva funcionalidad

## Impact

- **Affected code**: `edu-platform/frontend/src/pages/Dashboard.tsx`, `edu-platform/frontend/src/services/contentService.ts`
- **New files**: `content/courses.json`
- **Build config**: `edu-platform/frontend/vite.config.ts` (para copiar courses.json a public/)
- **Dependencies**: Ninguna nueva, reutiliza `progressService` existente
- **APIs**: No hay cambios a APIs (MVP usa localStorage)
