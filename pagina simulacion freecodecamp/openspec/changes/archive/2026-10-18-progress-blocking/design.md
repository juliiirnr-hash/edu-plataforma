# Design: progress-blocking

## Context

Ver `proposal.md` (Why). Estado actual: `AppLayout` renderiza TheoryPanel/EditorPanel para cualquier unidad sin verificar bloqueos. `progressService.getProgress(courseId)` devuelve `completedUnits` y `exams` (incluyendo `partial-1`, `partial-2`, `final` con `passed`). `Sidebar` ya recibe `completedUnits` por props.

## Goals / Non-Goals

- Goals: bloquear unidad 4/8/última si falta examen previo; mostrar mensaje y botón al examen; bloqueo secuencial (no saltar unidades); Sidebar muestra locks visuales.
- Non-Goals: editar exámenes, crear exámenes, backend, autenticación.

## Decisions

- **Bloqueo en AppLayout (Opción A):** antes de renderizar paneles, calcular si `unitId` está bloqueado. Si sí, renderizar overlay en vez de TheoryPanel/EditorPanel.
- **Unidades de hito:** 4 → partial-1, 8 → partial-2, última unidad → final. Si el curso tiene menos de 8 unidades, la última es el hito del final.
- **Regla secuencial:** no se puede acceder a unidad N sin haber completado todas las unidades con orden menor.
- **Estado de examen:** se consulta `getProgress(courseId).exams[examId].passed`.
- **Sidebar:** recibe `completedUnits` (ya lo recibe) y además se le pasa `blockedUnits` o se calcula dentro con la misma lógica de bloqueo para mostrar candados.
- **Botón de navegación:** usa `useNavigate` para ir a `/course/:id/exam/partial-1`, etc.

## Risks / Trade-offs

- [Risk] Usuario llega por URL directa a unidad bloqueada → Mitigación: AppLayout lo intercepta y muestra bloqueo antes de renderizar contenido.
- [Risk] Curso sin exámenes definidos (ej. bd1 tiene `partial: []`) → Mitigación: si no hay examen definido para el hito, no se bloquea (el examen no existe, no se puede aprobar).
- [Risk] Cursos con menos de 4 unidades → Mitigación: solo aplica bloqueo si el hito existe dentro del curso.

## Migration Plan

Aditivo en AppLayout y Sidebar. Rollback: revertir ambos archivos. Sin migración de datos.

## Open Questions

Ninguna.
