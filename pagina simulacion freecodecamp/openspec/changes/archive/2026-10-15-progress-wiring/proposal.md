# Proposal

## Why

`markUnitComplete` existe y está testeada, pero ningún flujo de UI la llama: completar un quiz no deja rastro visible y el check solo aparecería al navegar (el Sidebar lee progreso únicamente durante el render). El loop pedagógico "aprueba → ve tu avance" está roto.

## What Changes

- `AppLayout` pasa el `quiz` real de la unidad a `EditorPanel` y un `onComplete` que llama `markUnitComplete` y refresca un estado local de completadas.
- `Sidebar` recibe `completedUnits` por props (deja de leer storage directo) y muestra el ✓ en vivo, sin navegar.
- El laboratorio queda con el mismo contrato listo: cuando exista su UI real, llama `markUnitComplete` igual.
- Sin hook global, sin bloqueo secuencial, sin exámenes (Fase 4).

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `progress-tracking`: completar un quiz marca la unidad y el sidebar lo refleja en vivo.

## Impact

- Afecta: `AppLayout.tsx`, `Sidebar.tsx`. `EditorPanel`/`QuizComponent` sin cambios (ya exponen lo necesario).
- Sin cambios de rutas, servicios ni esquemas. Sin **BREAKING**.
