# Proposal

## Why

Los JSONs de cursos (`bd1-mysql.json` y `bd2-postgres-nosql.json`) existen pero contienen solo una unidad cada uno y sin exámenes reales (`partial: []`, `final.questions: []`). El ROADMAP Fase 5 exige contenido real basado en `archivos_cursos/`, con teoría profunda, quizzes, laboratorios, exámenes parciales cada 4 unidades y examen final. Sin contenido real, la plataforma no tiene nada que mostrar y el modelo pedagógico no se puede validar.

## What Changes

- Llenar `edu-platform/frontend/public/content/bd1-mysql.json` con unidades reales (teoría en Markdown, quizzes, laboratorios con datasets y test suites), exámenes parciales en unidades 4 y 8, examen final en unidad 10.
- Llenar `edu-platform/frontend/public/content/bd2-postgres-nosql.json` con la misma estructura para PostgreSQL + NoSQL.
- Validar ambos JSON contra `CourseSchema` antes de considerarlos listos.
- Crear un script de validación `edu-platform/frontend/scripts/validate-course-content.js` que cargue y valide cualquier JSON de curso contra `CourseSchema`, para usarlo como red de seguridad al agregar nuevas materias (Fase B futura).

## Capabilities

### New Capabilities

- `real-content-validation`: contenido real de cursos basado en archivos de estudio, con validación de esquemas Zod.

### Modified Capabilities

- `frontend-foundation`: el contenido real de los cursos alimenta el Sidebar, TheoryPanel, EditorPanel y los exámenes; el requisito de "contenido real" queda cubierto.

## Impact

- Afecta: `edu-platform/frontend/public/content/bd1-mysql.json`, `bd2-postgres-nosql.json`, nuevo `edu-platform/frontend/scripts/validate-course-content.js`.
- No toca el frontend existente (componentes, rutas, servicios). Sin **BREAKING**.
