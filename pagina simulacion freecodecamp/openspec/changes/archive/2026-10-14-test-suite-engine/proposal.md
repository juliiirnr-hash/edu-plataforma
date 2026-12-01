# Proposal

## Why

Las unidades `laboratorio` traen `dataset` (scripts SQL) y `testSuite` (`query` de referencia + `expected`), pero no existe nada que ejecute SQL en el navegador. Sin motor, la validación pedagógica central ("validar por resultados, no por sintaxis exacta", regla dura del proyecto) es imposible y el LabComponent (3.3) no tiene qué consumir.

## What Changes

- Nuevo `src/services/testSuiteEngine.ts` con `executeQuery(sql, dataset)` (corre SQL sobre SQLite en WASM) y `validateResult(actual, expected)` (comparación flexible de filas).
- Comparación insensible a orden de filas y de columnas; números/strings comparados por valor (tolerando `1` vs `"1"` según tipo de columna declarado).
- Errores de sintaxis SQL traducidos a mensajes claros en español.
- Tests unitarios del motor con datasets y suites de ejemplo (SELECT, WHERE, JOIN, error de sintaxis, set vacío).
- El checklist visual y Monaco quedan explícitamente fuera: los consume el change del LabComponent (3.3).

## Capabilities

### New Capabilities

- `test-suite-engine`: ejecución de SQL en el navegador sobre datasets del curso y validación flexible de resultados contra los esperados.

### Modified Capabilities

Ninguna.

## Impact

- Nueva dependencia: `sql.js` (+ su WASM empaquetado vía `locateFile` o `?url` en Vite). Sin cambios en rutas, servicios existentes ni esquemas.
- Supuesto registrado: dialecto SQLite; el contenido usa SQL básico compatible (CREATE/INSERT/SELECT). Diferencias MySQL/Postgres reales fuera de ese subconjunto no se cubren.
