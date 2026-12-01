# Proposal

## Why

El `EditorPanel` actualmente muestra un marcador de posición ("Monaco se implementará en Fase 3") para unidades de tipo `laboratorio`. El servidor backend ya está listo (C-09) y el servicio `contentService` ya carga unidades con `dataset` y `testSuite`. Falta conectar el Editor de Monaco para que el usuario pueda escribir SQL y validarlo contra los casos de prueba del curso.

## What Changes

- Nuevo componente `src/components/panels/LabEditor.tsx` que recibe `dataset`, `testSuite` y `onComplete`, y renderiza Monaco Editor con el SQL del usuario.
- Al confirmar, ejecuta `loadUnit`/`executeQuery` sobre el dataset y valida con `testSuiteEngine.validateResult`.
- Muestra checklist de tests con indicadores verde/rojo (checklist visual).
- Cuando todas las pruebas pasan, llama a `onComplete` para marcar la unidad como completada.
- `AppLayout.tsx` pasa `dataset`, `testSuite` y `onComplete` a `EditorPanel`, que a su vez renderiza `LabEditor` cuando `lessonType === 'laboratorio'`.
- `EditorPanel.tsx` deja de mostrar el placeholder y renderiza `LabEditor` para unidades tipo `laboratorio`.

## Capabilities

### New Capabilities

- `lab-editor`: entorno de edición SQL en el navegador con validación automática contra casos de prueba predefinidos.

## Impact

- Afecta: `edu-platform/frontend/src/components/panels/EditorPanel.tsx`, `edu-platform/frontend/src/components/layout/AppLayout.tsx`, nuevo `edu-platform/frontend/src/components/panels/LabEditor.tsx`.
- Nueva dependencia de runtime: `@monaco-editor/react` (ya instalada en `package.json`).
- Sin cambios en rutas ni en `contentService`.
