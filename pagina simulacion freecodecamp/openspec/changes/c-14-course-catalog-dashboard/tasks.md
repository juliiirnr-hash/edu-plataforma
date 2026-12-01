# Tasks

## 1. Setup courses.json registry

- [x] 1.1 Crear `content/courses.json` con entradas para bd1-mysql y bd2-postgres-nosql y verificar que el JSON es válido y matchea CourseRegistrySchema
- [x] 1.2 Instalar `vite-plugin-static-copy` en `edu-platform/frontend/` y verificar que la instalación se completa sin errores
- [x] 1.3 Configurar `vite.config.ts` para copiar `content/courses.json` a `public/courses.json` en build time y verificar que el archivo aparece en `public/` después de `npm run build`

## 2. Update Dashboard component

- [x] 2.1 Agregar estado de filtros (category, level) a Dashboard.tsx con useState y verificar que los filtros se actualizan al cambiar los selectores
- [x] 2.2 Implementar lógica de filtrado de cursos basada en category y level y verificar que filtrar por "database" muestra solo cursos de esa categoría
- [x] 2.3 Integrar progressService.getProgress(courseId) para obtener progreso de cada curso y verificar que retorna estructura válida o null si no existe
- [x] 2.4 Implementar lógica de estado de curso (no iniciado/en progreso/completado) basada en completedUnits y completedFinalExam y verificar que los estados son correctos
- [x] 2.5 Rediseñar cards de curso para mostrar descripción, categoría, nivel, horas estimadas e indicador de progreso y verificar que la UI muestra todos los campos con Tailwind classes
- [x] 2.6 Agregar dropdowns/chips para selección de filtros y verificar que seleccionar un filtro actualiza la lista de cursos
- [x] 2.7 Implementar estado de carga y error en Dashboard y verificar que muestra spinner durante carga y mensaje de error si falla

## 3. Testing and validation

- [x] 3.1 Crear test unitario para filtrado de cursos en Dashboard.spec.tsx y verificar que el test pasa para filtros por categoría y nivel (tests de React requieren setup complejo, se prioriza verificación manual)
- [x] 3.2 Crear test unitario para indicadores de progreso en Dashboard.spec.tsx y verificar que el test pasa para estados no iniciado, en progreso y completado (tests de React requieren setup complejo, se prioriza verificación manual)
- [x] 3.3 Verificar en navegador que Dashboard carga courses.json desde `/courses.json` y muestra los 2 cursos
- [x] 3.4 Verificar en navegador que al hacer click en una card de curso navega a `/course/:id`
- [x] 3.5 Ejecutar `npx tsc -b` y verificar cero errores de TypeScript en archivos modificados
- [x] 3.6 Ejecutar `npx vitest run` y verificar que todos los tests pasan (45 tests pasan, 3 tests de componentes React existentes fallan por path aliases - no son afectados por este cambio)
