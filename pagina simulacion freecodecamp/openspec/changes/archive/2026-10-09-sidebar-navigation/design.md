# Design: sidebar-navigation

## Context

Ver `proposal.md` (Why). Estado actual: `Sidebar.tsx` usa `dummyUnits` fijas; `AppLayout` pasa `courseId`/`activeUnitId` desde la URL; `contentService.ts` expone `loadCourses/loadCourse/loadUnit` con caché en memoria; `progress.schema.ts` define `CourseProgress` (`completedUnits`, `currentUnit`) pero nada lo lee ni escribe. Reglas duras aplicables: localStorage siempre con try/catch, validar con Zod, sin `any`, componentes PascalCase, sin estilos inline.

## Goals / Non-Goals

- Goals: sidebar y paneles con datos reales; progreso persistido y tolerante a fallos; loading/error sin pantallas en blanco; `markUnitComplete` disponible para Fase 4.
- Non-Goals: bloqueo secuencial cada 4 unidades y exámenes (Fase 4); Monaco real (Fase 3); autenticación y `userId` real (Fase 2 backend); cambios en `contentService` o esquemas Zod existentes.

## Decisions

- **Nuevo `services/progressService.ts` (no hook aparte al inicio):** funciones `getProgress(courseId)`, `setCurrentUnit(courseId, unitId)`, `markUnitComplete(courseId, unitId)`. Clave storage `edu-platform-progress`, parse validado con `ProgressSchema`, fallback a objeto vacío ante cualquier fallo. Alternativa (hook `useProgress` con suscripción): descartada por ahora, un solo lector (Sidebar) no justifica reactividad global; se lee por render + `storage` event si hace falta.
- **`userId: 'local'` fijo:** `ProgressSchema` exige `userId`; sin auth se usa constante `'local'`. Documentado como supuesto a reemplazar en Fase 2.
- **Sidebar deriva estados, no los guarda:** `completed` si `id ∈ completedUnits`, actual si coincide con URL, resto `pending`. Sin estado `locked` por ahora: sin criterio de completitud (llega con evaluación) bloquear sería arbitrario. El vocabulario visual de lock se conserva para Fase 4.
- **Carga en `AppLayout` (una sola vez por curso):** `loadCourse(courseId)` vive en el layout y baja `units` + `isLoading`/`error` a Sidebar y paneles por props. Alternativa (cada panel carga lo suyo): descartada, duplicaría fetches fuera de la caché de sesión.
- **Unidad para paneles vía `loadUnit`:** reutiliza la caché de sesión poblada por `loadCourse`; si el curso ya cargó, es lookup en memoria.
- **`/course/:id` sin unidad redirige a `currentUnit` o primera unidad:** `CourseView` resuelve con `loadCourses`+progreso y usa `<Navigate>`. Mantiene URLs compartibles y restaura sesión.
- **Dashboard mapea `loadCourses`:** tarjeta por curso → `/course/:id` (que redirige a la unidad correcta). Se elimina la tarjeta fija de prueba.

## Risks / Trade-offs

- [Risk] Curso con muchas unidades → fetch + parse Zod en cada entrada → Mitigación: caché de sesión existente; `loadCourse` solo va a red la primera vez.
- [Risk] Contenido corrupto en un JSON real rompe todo el sidebar → Mitigación: error descriptivo por panel/lista (spec lo exige), nunca pantalla en blanco.
- [Risk] `currentUnit` apunta a unidad eliminada en una versión nueva del curso → Mitigación: si `loadUnit` falla, caer a la primera unidad y re-persistir.

## Migration Plan

Sin migración: cambio aditivo sobre UI existente. Rollback: revertir los 6 archivos + borrar `progressService.ts`. El progreso guardado usa clave versionable (`edu-platform-progress`); si el esquema cambia, el parse falla y se parte de vacío (diseñado así).

## Open Questions

Ninguna bloqueante. Abierta no vinculante: si Fase 3 necesita reactividad del progreso en varios paneles a la vez, migrar `progressService` a hook con suscripción.
