# Tasks

## 1. Servicio de ejecución de SQL
- [ ] 1.1 Crear `src/services/testSuiteEngine.ts` con `executeQuery(sql, dataset)` y `validateResult(actual, expected)` y verificar que pasa tests
- [ ] 1.2 Crear tests unitarios para `testSuiteEngine` cubriendo consulta válida, error de sintaxis y tabla inexistente
- [ ] 1.3 Ejecutar `npx vitest run` en `src/services/__tests__/testSuiteEngine.test.ts` y verificar que pasa

## 2. Componente LabEditor
- [ ] 2.1 Crear `src/components/panels/LabEditor.tsx` con `react-monaco-editor` y `sql.js`
- [ ] 2.2 Implementar `executeQuery` + `validateResult` al hacer clic en "Ejecutar"
- [ ] 2.3 Mostrar checklist de tests con indicadores verde/rojo
- [ ] 2.4 Llamar `onComplete` cuando todas las pruebas pasan

## 3. Integración en AppLayout
- [ ] 3.1 Modificar `AppLayout.tsx` para pasar `dataset`, `testSuite` y `onComplete` a `LabEditor` cuando `unit.type === 'laboratorio'`
- [ ] 3.2 Verificar que `EditorPanel` sigue funcionando para `teorico-quiz`

## 4. Integración y verificación
- [ ] 4.1 Ejecutar `npx tsc -b` y verificar cero errores de TypeScript en archivos del change
- [ ] 4.2 Ejecutar `npx vitest run` y verificar suite verde
- [ ] 4.3 Verificación en navegador: abrir una unidad de laboratorio y ejecutar una consulta SQL
