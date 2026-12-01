# Proposal

## Why

El modelo pedagógico exige exámenes parciales cada 4 unidades que bloqueen el avance, y un examen final que bloquee la finalización del curso. Hoy cualquier usuario puede navegar a cualquier unidad sin importar si aprobó los exámenes previos, rompiendo la regla de progreso obligatorio.

## What Changes

- `AppLayout.tsx`: antes de renderizar TheoryPanel/EditorPanel, verifica si la unidad solicitada está bloqueada:
  - Unidad 4 → requiere examen parcial 1 aprobado
  - Unidad 8 → requiere examen parcial 2 aprobado
  - Última unidad → requiere examen final aprobado
  - Regla secuencial general: no se puede acceder a unidad N sin haber completado 1..N-1
- Si está bloqueada: renderiza un overlay/modal en vez del contenido, con mensaje descriptivo ("Debes aprobar Examen Parcial 1") y botón para navegar al examen correspondiente (`/course/:id/exam/partial-1`, `/course/:id/exam/partial-2`, `/course/:id/exam/final`).
- `Sidebar.tsx`: muestra ícono de lock en unidades futuras bloqueadas (ya recibe `completedUnits`; se añade lógica de examen previo).
- `progressService.ts`: ya expone `getProgress` con `exams`; se reutiliza sin cambios (solo lectura).

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `frontend-foundation`: el requisito de navegación de unidades y el sidebar ahora respetan el bloqueo por exámenes previos.

## Impact

- Afecta: `AppLayout.tsx`, `Sidebar.tsx`.
- No rompe rutas existentes ni servicios. Sin **BREAKING**.
