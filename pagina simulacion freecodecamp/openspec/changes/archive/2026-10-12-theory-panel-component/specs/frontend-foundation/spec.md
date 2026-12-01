# Spec Delta

## MODIFIED Requirements

### Requirement: TheoryPanel para contenido Markdown
El sistema SHALL tener un TheoryPanel que renderiza contenido Markdown con syntax highlighting, tablas GFM y tipografía optimizada para lectura en modo oscuro.

#### Scenario: Markdown renderizado correctamente
- **WHEN** el TheoryPanel recibe contenido Markdown
- **THEN** renderiza el texto con formato correcto (headers, listas, código)
- **AND** los bloques de código tienen syntax highlighting
- **AND** el panel tiene scroll independiente

#### Scenario: Placeholder cuando no hay contenido
- **WHEN** el TheoryPanel no tiene contenido asignado
- **THEN** muestra un mensaje de estado vacío
- **AND** el placeholder es visualmente claro

#### Scenario: Tablas y elementos GFM
- **WHEN** el contenido incluye tablas, task-lists o strikethrough (sintaxis GFM)
- **THEN** se renderizan como elementos HTML correspondientes
- **AND** las tablas son legibles en modo oscuro

#### Scenario: HTML crudo no se ejecuta
- **WHEN** el contenido incluye etiquetas HTML crudas
- **THEN** no se renderizan como HTML (se muestran como texto o se omiten)
- **AND** no hay riesgo de XSS por contenido de curso
