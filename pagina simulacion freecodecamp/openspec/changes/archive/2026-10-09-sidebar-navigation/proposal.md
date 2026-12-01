# Proposal

## Why

El Sidebar muestra 5 unidades codificadas de forma fija que no corresponden a ningún curso real, y los paneles Theory/Editor muestran placeholders sin contenido. Con `content-loader-service` archivado y cursos reales (`bd1-mysql`, `bd2-postgres-nosql`) disponibles en `public/content`, es el momento de conectar la navegación a datos reales. Además, `Unit` no trae estado, por lo que los checkmarks/locks necesitan una fuente de progreso persistida.

## What Changes

- Sidebar carga las unidades del curso real vía `loadCourse(courseId)` en vez de `dummyUnits`.
- Nuevo servicio de progreso (`progressService`): lee/escribe `CourseProgress` en localStorage (validado con Zod, wrapper try/catch), expone `completedUnits` y `currentUnit`.
- Estados del sidebar derivados del progreso: completada (en `completedUnits`), actual (URL/`currentUnit`), pendiente (resto). Sin regla de bloqueo secuencial todavía (eso es Fase 4, requiere evaluación).
- `currentUnit` se persiste al navegar; al entrar a un curso se restaura la última unidad visitada.
- TheoryPanel/EditorPanel reciben el `Unit` real de la URL vía `loadUnit(courseId, unitId)`; placeholders solo como fallback (carga/error/sin contenido).
- Dashboard lista los cursos reales vía `loadCourses` en vez de una tarjeta fija de prueba.
- Estados de carga y error en Sidebar y paneles (spinner/mensaje, sin pantalla en blanco).

## Capabilities

### New Capabilities

- `progress-tracking`: persistencia del progreso por curso en localStorage (unidades completadas, unidad actual), validada con Zod y tolerante a fallos de storage.

### Modified Capabilities

- `frontend-foundation`: el Sidebar y los paneles operan sobre unidades reales del curso y estados derivados del progreso (antes: datos ficticios y placeholders fijos).

## Impact

- Afecta: `Sidebar.tsx`, `AppLayout.tsx`, `TheoryPanel.tsx`, `EditorPanel.tsx`, `Dashboard.tsx`, `CourseView.tsx`; nuevo `services/progressService.ts` (+ hook `useProgress` si conviene); nuevo `services/contentService.ts` ya existe y se reutiliza sin cambios.
- No rompe rutas existentes (`/course/:id/:unitId` se mantiene). El curso de prueba `test` deja de existir como id especial; las URLs dummy (`/course/test/unit-N`) solo funcionan si el curso existe.
- Supuesto registrado: usuario único local (`userId: 'local'`) hasta que exista autenticación (Fase 2 del backend).
