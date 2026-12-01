# Tasks

## 1. Motor de ejecución

- [x] 1.1 Instalar `sql.js` y resolver la carga del WASM en Vite 8 (`?url` o `public/` + `locateFile`), y verificar que una query de prueba corre en el navegador sin errores de carga
- [x] 1.2 Implementar `executeQuery(sql, dataset)` en `src/services/testSuiteEngine.ts` (DB efímera, aplica schema+data, devuelve filas como registros) y verificar con test que `SELECT * FROM users` devuelve lo insertado

## 2. Validación flexible y errores

- [x] 2.1 Implementar `validateResult(actual, expected)` (multiset insensible a orden de filas/columnas, con diff de faltantes/sobrantes) y verificar con tests que el reordenamiento pasa y filas de más/menos no
- [x] 2.2 Mapear errores SQLite a mensajes claros en español (conservando original en `details`) y verificar con test que una sintaxis inválida devuelve mensaje pedagógico sin romper la siguiente ejecución

## 3. Integración y verificación

- [x] 3.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 3.2 Verificar con la suite real de `bd2-postgres-nosql` (test-1) que referencia y validación pasan end-to-end desde el servicio
