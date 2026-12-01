# Spec Delta

## MODIFIED Requirements

### Requirement: Sidebar con navegación de unidades
El sistema SHALL tener un Sidebar que muestra las unidades reales del curso (cargadas vía el servicio de carga de contenido) con indicadores de estado derivados del progreso persistido.

#### Scenario: Sidebar muestra unidades
- **WHEN** el Sidebar se renderiza para un curso
- **THEN** muestra la lista de unidades del curso ordenadas por `order` con sus títulos reales
- **AND** cada unidad tiene un indicador de estado (pendiente, completada) derivado del progreso
- **AND** las unidades son navegables sin recarga de página

#### Scenario: Indicador de unidad actual
- **WHEN** el usuario está en una unidad específica
- **THEN** el Sidebar resalta visualmente esa unidad
- **AND** el highlight indica claramente la posición actual

#### Scenario: Sidebar en carga o error
- **WHEN** las unidades del curso todavía se están cargando
- **THEN** el Sidebar muestra un estado de carga en vez de una lista vacía
- **WHEN** la carga del curso falla
- **THEN** el Sidebar muestra un mensaje de error descriptivo
- **AND** la aplicación no queda en pantalla en blanco

## ADDED Requirements

### Requirement: Dashboard lista cursos disponibles reales
El sistema SHALL mostrar en el Dashboard la lista de cursos disponibles cargados vía el servicio de carga de contenido, cada uno navegable a su primera unidad o a la unidad actual guardada.

#### Scenario: Dashboard muestra cursos reales
- **WHEN** el usuario accede a `/`
- **THEN** ve la lista de cursos con título y descripción
- **AND** cada curso enlaza a su vista sin recarga de página

### Requirement: Paneles muestran la unidad real de la URL
El sistema SHALL alimentar TheoryPanel y EditorPanel con la unidad indicada por la URL, cargada vía el servicio de carga de contenido.

#### Scenario: Unidad real renderizada
- **WHEN** el usuario accede a `/course/:id/:unitId`
- **THEN** TheoryPanel muestra el Markdown de esa unidad
- **AND** EditorPanel muestra el editor o quiz según el tipo de la unidad

#### Scenario: Unidad inexistente muestra error
- **WHEN** el `unitId` de la URL no existe en el curso
- **THEN** los paneles muestran un mensaje de error descriptivo
- **AND** la aplicación no queda en pantalla en blanco
