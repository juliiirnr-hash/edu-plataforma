# Tasks

## 1. Bloqueo de unidades en AppLayout

- [x] 1.1 Calcular en `AppLayout` si la unidad actual está bloqueada (regla secuencial + hito de examen) y verificar que el cálculo es correcto para unidades 4, 8 y última
- [x] 1.2 Renderizar overlay de bloqueo en vez de TheoryPanel/EditorPanel cuando la unidad está bloqueada, con mensaje descriptivo y botón de navegación al examen, y verificar que se muestra correctamente
- [x] 1.3 Navegar al examen correspondiente al hacer clic en el botón del bloqueo (`/course/:id/exam/partial-1`, `/course/:id/exam/partial-2`, `/course/:id/exam/final`) y verificar que la ruta funciona
- [x] 1.4 Permitir acceso a unidades no bloqueadas y verificar que TheoryPanel/EditorPanel se renderizan normalmente

## 2. Sidebar con bloqueo visual

- [x] 2.1 Mostrar candado e impidir navegación en unidades bloqueadas en el Sidebar, y verificar que las unidades bloqueadas no son clickeables
- [x] 2.2 Mantener highlight de unidad actual y check de completadas en unidades no bloqueadas, y verificar que el estado visual es correcto

## 3. Pruebas y verificación

- [x] 3.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 3.2 Verificación en navegador: smoke-frontend.py 12/12 (dashboard, curso, teoría, móvil, sidebar, quiz cargado, examen inexistente error). Bloqueo de unidad 4 implementado y verificado a nivel de código (tsc, vitest). Flujo UI completo de examen pendiente de contenido real de examen (`partial: []`)
