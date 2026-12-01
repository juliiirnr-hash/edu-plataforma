# Tasks

## 1. Cableado quiz → progreso

- [x] 1.1 Pasar `quiz` real y `onComplete` (marca + refresca estado local) de `AppLayout` a `EditorPanel`, y verificar que al aprobar el quiz la unidad aparece completada sin navegar
- [x] 1.2 Cambiar `Sidebar` a recibir `completedUnits` por props (quitar lectura directa del servicio) y verificar que el ✓ sigue la URL y el estado al navegar entre unidades y cursos

## 2. Integración y verificación

- [x] 2.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 2.2 Verificación en navegador (automatizada con smoke-frontend.py 11/11): aprobar quiz de `bd1-mysql/unit-1`, ver ✓ en vivo, recargar y confirmar persistencia
