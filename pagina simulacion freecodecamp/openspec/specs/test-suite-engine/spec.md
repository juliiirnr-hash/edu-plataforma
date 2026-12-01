# test-suite-engine Specification

## Purpose
Permite ejecutar consultas SQL de los usuarios en el navegador sobre los datasets de cada unidad y validar los resultados contra los esperados, sin backend.

## Requirements

### Requirement: Ejecución de SQL sobre dataset del curso
El sistema SHALL ejecutar una consulta SQL arbitraria del usuario sobre el dataset (schema + data) de la unidad usando un motor SQLite en el navegador.

#### Scenario: SELECT válido devuelve filas
- **WHEN** se ejecuta `SELECT * FROM users` sobre el dataset de ejemplo
- **THEN** devuelve las filas insertadas con sus columnas
- **AND** no requiere red ni backend

#### Scenario: Schema y data se cargan antes de ejecutar
- **WHEN** se ejecuta una query con un dataset nuevo
- **THEN** el motor aplica primero el script `schema` y luego `data`
- **AND** consultas a tablas inexistentes fallan con error claro

#### Scenario: Error de sintaxis con mensaje claro
- **WHEN** la query tiene sintaxis inválida
- **THEN** el sistema devuelve un error en español indicando el problema
- **AND** no se rompe la sesión del motor (siguientes queries funcionan)

### Requirement: Validación flexible de resultados
El sistema SHALL comparar las filas obtenidas contra las `expected` del test ignorando orden de filas y de columnas, comparando por valor.

#### Scenario: Mismo resultado en distinto orden pasa
- **WHEN** la query devuelve las filas esperadas en distinto orden
- **THEN** la validación pasa

#### Scenario: Columnas en distinto orden pasan
- **WHEN** la query devuelve las columnas esperadas en distinto orden
- **THEN** la validación pasa

#### Scenario: Fila faltante o sobrante no pasa
- **WHEN** falta una fila esperada o hay una fila de más
- **THEN** la validación no pasa
- **AND** el resultado indica qué difiere (faltantes vs sobrantes)

#### Scenario: Validación nunca compara strings de query
- **WHEN** la query del usuario es sintácticamente distinta a la de referencia pero devuelve lo mismo
- **THEN** la validación pasa (vale el resultado, no el texto)
