# Tasks

## 1. Servicio de progreso

- [x] 1.1 Crear `src/services/progressService.ts` (`getProgress`, `setCurrentUnit`, `markUnitComplete`, clave `edu-platform-progress`, try/catch) y verificar que `npx vitest run` pasa con tests de guardado, restauración y storage roto
- [x] 1.2 Agregar tests de `progressService` (round-trip, JSON corrupto → vacío, localStorage que lanza → no rompe) y verificar que el grupo corre en verde

## 2. Sidebar con datos reales

- [x] 2.1 Cargar `loadCourse(courseId)` en `AppLayout` y pasar `units` + `isLoading`/`error` a `Sidebar`, eliminando `dummyUnits`, y verificar que `/course/bd1-mysql/unit-1` lista las unidades reales del JSON
- [x] 2.2 Derivar estados desde el progreso (`completed` ∈ `completedUnits`, actual = URL, resto `pending`) y verificar que el highlight sigue la URL al navegar entre unidades
- [x] 2.3 Agregar estados de carga y error en `Sidebar` y verificar que con red bloqueada aparece mensaje descriptivo en vez de pantalla en blanco

## 3. Paneles y dashboard reales

- [x] 3.1 Alimentar `TheoryPanel`/`EditorPanel` con `loadUnit(courseId, unitId)` y fallback a placeholder ante unidad inexistente, y verificar que una unidad `teorico-quiz` muestra su Markdown y una `laboratorio` su placeholder de editor
- [x] 3.2 Listar cursos reales en `Dashboard` vía `loadCourses` (eliminar tarjeta fija de prueba) y verificar que cada tarjeta navega a `/course/:id` sin recarga
- [x] 3.3 Resolver `/course/:id` en `CourseView` redirigiendo a `currentUnit` guardada o primera unidad con `<Navigate>`, y verificar que entrar sin unidad cae en la unidad esperada

## 4. Integración y verificación

- [x] 4.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 4.2 Verificación manual en navegador: persistencia al recargar, responsive <768px con datos reales, y navegación SPA entre cursos y unidades sin recarga
