# Spec Delta

## Purpose

Permite escribir y ejecutar consultas SQL en el navegador sobre los datasets de cada unidad de laboratorio, validando los resultados contra los casos de prueba definidos en el curso, sin necesidad de backend.

## ADDED Requirements

### Requirement: Ejecución de SQL sobre dataset del curso
El sistema SHALL ejecutar una consulta SQL arbitraria del usuario sobre el dataset (schema + data) de la unidad usando un motor SQLite en el navegador (sql.js).

#### Scenario: SELECT válido devuelve filas
- **WHEN** el usuario ejecuta `SELECT * FROM users` sobre el dataset de ejemplo
- **THEN** devuelve las filas insertadas con sus columnas
- **AND** no requiere red ni backend

#### Scenario: Schema y data se cargan antes de ejecutar
- **WHEN** se ejecuta una query con un dataset nuevo
- **THEN** el motor aplica primero el script `schema` y luego `data`
- **AND** consultas a tablas inexistentes fallan con error claro

#### Scenario: Error de sintaxis con mensaje claro
- **WHEN** la query tiene sintaxis inválida
- **THEN** el sistema devuelve un error en español indicando el problema
- **AND** la sesión del editor no se rompe (siguientes queries funcionan)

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

### Requirement: Editor de SQL con Monaco
El sistema SHALL proporcionar un editor de texto con sintaxis SQL en el panel derecho para unidades de tipo `laboratorio`.

#### Scenario: Editor renderiza con contenido inicial
- **WHEN** el usuario accede a una unidad de tipo laboratorio
- **THEN** el editor muestra el contenido inicial vacío o un placeholder
- **AND** el editor tiene sintaxis SQL resaltada

#### Scenario: Usuario escribe SQL y ejecuta
- **WHEN** el usuario escribe una consulta SQL y hace clic en "Ejecutar"
- **THEN** el sistema ejecuta la consulta sobre el dataset de la unidad
- **AND** muestra el resultado o un mensaje de error descriptivo

#### Scenario: Validación automática al ejecutar
- **WHEN** el usuario ejecuta una consulta válida
- **THEN** el sistema compara el resultado con `expected` del test
- **AND** marca el test como aprobado (verde) o fallido (rojo) en el checklist

## ADDED Requirements

### Requirement: EditorPanel para Monaco Editor o quizzes
El sistema SHALL tener un EditorPanel que puede renderizar Monaco Editor o componentes de quiz según el tipo de lección.

#### Scenario: EditorPanel muestra Monaco para laboratorio
- **WHEN** la lección es de tipo 'laboratorio'
- **THEN** el EditorPanel renderiza Monaco Editor con el dataset de la unidad
- **AND** el usuario puede escribir y ejecutar consultas SQL
- **AND** los resultados se validan contra el testSuite de la unidad
