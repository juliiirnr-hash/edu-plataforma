# Design: lab-monaco-editor

## Context

Ver `proposal.md` (Why). Estado actual: `EditorPanel` muestra un placeholder "Monaco se implementará en Fase 3" para unidades de tipo laboratorio. `contentService.ts` ya carga unidades con `dataset` y `testSuite`. `testSuiteEngine.ts` ya tiene `executeQuery(sql, dataset)` y `validateResult(actual, expected)`. `@monaco-editor/react` ya está instalado como dependencia en `package.json`.

## Goals / Non-Goals

- **Goals:** Editor de SQL funcional en el navegador para unidades laboratorio; validación contra testSuite; feedback visual (checklist verde/rojo); integración con `onComplete` para marcar unidad completada.
- **Non-Goals:** Guardado persistente del código escrito por el usuario; soporte para múltiples pestañas de editor; integración con backend real (Fase 2).

## Decisions

- **Componente `LabEditor` en `src/components/panels/LabEditor.tsx`:** recibe props `dataset`, `testSuite`, `onComplete`. Es el componente principal que renderiza Monaco Editor y gestiona el ciclo de validación.
- **Inyección en `AppLayout.tsx`:** cuando `unit?.type === 'laboratorio'`, renderiza `LabEditor` pasando `unit.content.dataset`, `unit.content.testSuite` y `handleComplete`. Cuando es `teorico-quiz`, se renderiza `EditorPanel` con `quiz` como ya ocurre.
- **EditorPanel deja de renderizar nada para laboratorio:** deja de ser necesario porque AppLayout decide qué renderizar según `unit.type`. Se puede dejar como está o simplificar; no se toca para no romper nada.
- **`sql.js` para ejecución:** ya instalado como dependencia en `package.json` (versión ^1.14.2). Se usa `executeQuery` y `validateResult` de `src/services/testSuiteEngine.ts`.
- **Monaco Editor vía `@monaco-editor/react`:** ya instalada como dependencia. Se usa el componente `<Editor>` con `language="sql"` y theme por defecto (o `vs-dark` para consistencia con modo oscuro).
- **Estado del editor:** se guarda en `useState` para el SQL escrito por el usuario. Al hacer clic en "Ejecutar", se llama a `executeQuery(sql, dataset)` y luego `validateResult(result.rows, testSuite[i].expected)` para cada test.
- **Estado de resultados:** un array de objetos `{ testId, passed }` que se muestra como checklist debajo del editor.
- **`onComplete`:** se llama cuando todos los tests pasan (`validateResult(...).passed === true` para todos).

## Risks / Trade-offs

- [Risk] `sql.js` tiene un WASM de ~1 MB que se carga la primera vez que se abre un laboratorio → Mitigación: carga perezosa (lazy import) o aceptar el tamaño dado que es un cambio metodológico, no de performance crítica.
- [Risk] Los datasets de los JSON pueden no tener datos esperados bien definidos → Mitigación: validar en el change de `real-content-validation` que todos los `testSuite` tengan `expected` válido.
- [Risk] `sql.js` puede no soportar algunas funciones SQL específicas de PostgreSQL → Mitigación: usar solo SQL estándar en los datasets y pruebas de los cursos.

## Migration Plan

Aditivo: nuevo componente `LabEditor.tsx`, modificar `AppLayout.tsx` para pasarle `dataset`, `testSuite` y `onComplete`. Rollback: eliminar `LabEditor.tsx` y revertir `AppLayout.tsx` al placeholder anterior.

## Open Questions

Ninguna.
