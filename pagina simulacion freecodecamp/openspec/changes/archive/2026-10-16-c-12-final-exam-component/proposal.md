# Proposal

## Why

El sistema de evaluaciones actual (C-11) implementa exámenes parciales que bloquean el avance cada 4 unidades, pero falta el examen final acumulativo que certifica la completitud del curso. Sin este componente, los estudiantes pueden completar todas las unidades pero no hay un hito final de certificación ni marcado de curso completado en el sistema.

## What Changes

- Crear componente `FinalExamComponent` que extiende la lógica de `PartialExamComponent` (C-11)
- Agregar verificación de que todas las unidades estén completadas antes de permitir acceso al examen final
- Al aprobar el examen final (≥ passingScore), marcar el curso como completado en localStorage
- Mostrar pantalla de felicitación con badge opcional de certificación
- Reutilizar componentes de preguntas, validación y feedback de C-11 para evitar duplicación

## Capabilities

### New Capabilities
- Ninguna nueva capability - se extiende funcionalidad existente

### Modified Capabilities
- `exam-system`: Agregar requisitos específicos para examen final acumulativo (todas las unidades), verificación de completitud previa de unidades, y marcado de curso como completado al aprobar

## Impact

- Componentes afectados: `FinalExamComponent` (nuevo), reutiliza `PartialExamComponent` (C-11)
- Hooks afectados: `useProgress` (C-10) - agregar función `markCourseCompleted(courseId)`
- Esquema de datos: `ProgressSchema` - agregar campo `completedAt` en el objeto de curso
- APIs internas: servicio de exámenes (`examService.ts`) - agregar carga de examen final
- Dependencias: C-11 (partial-exam-component) debe estar completado
