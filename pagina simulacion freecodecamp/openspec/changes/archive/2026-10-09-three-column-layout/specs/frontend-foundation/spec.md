# Spec Delta

## ADDED Requirements

### Requirement: Layout de 3 columnas implementado
El sistema SHALL tener un layout de 3 columnas (Sidebar | TheoryPanel | EditorPanel) que divide la pantalla para navegación, contenido teórico y práctica.

#### Scenario: Layout de 3 columnas visible
- **WHEN** el usuario accede a una vista de curso
- **THEN** la pantalla muestra 3 columnas horizontales
- **AND** la columna izquierda es el Sidebar (navegación)
- **AND** la columna central es el TheoryPanel (Markdown)
- **AND** la columna derecha es el EditorPanel (Monaco/Quiz)

#### Scenario: Proporciones de columnas
- **WHEN** el layout se renderiza en desktop
- **THEN** el Sidebar ocupa ~20% del ancho
- **AND** el TheoryPanel ocupa ~45% del ancho
- **AND** el EditorPanel ocupa ~35% del ancho

### Requirement: Sidebar con navegación de unidades
El sistema SHALL tener un Sidebar que muestra la lista de unidades del curso con indicadores de progreso.

#### Scenario: Sidebar muestra unidades
- **WHEN** el Sidebar se renderiza
- **THEN** muestra una lista de unidades con títulos
- **AND** cada unidad tiene un indicador de estado (pendiente, completada, bloqueada)
- **AND** las unidades clickeables son navegables

#### Scenario: Indicador de unidad actual
- **WHEN** el usuario está en una unidad específica
- **THEN** el Sidebar resalta visualmente esa unidad
- **AND** el highlight indica claramente la posición actual

### Requirement: TheoryPanel para contenido Markdown
El sistema SHALL tener un TheoryPanel que renderiza contenido Markdown con syntax highlighting.

#### Scenario: Markdown renderizado correctamente
- **WHEN** el TheoryPanel recibe contenido Markdown
- **THEN** renderiza el texto con formato correcto (headers, listas, código)
- **AND** los bloques de código tienen syntax highlighting
- **AND** el panel tiene scroll independiente

#### Scenario: Placeholder cuando no hay contenido
- **WHEN** el TheoryPanel no tiene contenido asignado
- **THEN** muestra un mensaje de estado vacío
- **AND** el placeholder es visualmente claro

### Requirement: EditorPanel para Monaco Editor o quizzes
El sistema SHALL tener un EditorPanel que puede renderizar Monaco Editor o componentes de quiz según el tipo de lección.

#### Scenario: EditorPanel muestra Monaco
- **WHEN** la lección es de tipo 'laboratorio'
- **THEN** el EditorPanel renderiza Monaco Editor
- **AND** el editor soporta syntax highlighting SQL
- **AND** el editor tiene espacio para escribir consultas

#### Scenario: EditorPanel muestra quiz
- **WHEN** la lección es de tipo 'teorico-quiz'
- **THEN** el EditorPanel renderiza componente de quiz
- **AND** el quiz muestra preguntas de opción múltiple
- **AND** el usuario puede seleccionar respuestas

### Requirement: React Router configurado
El sistema SHALL tener React Router v6 configurado con rutas para navegación SPA.

#### Scenario: Ruta de dashboard
- **WHEN** el usuario accede a `/`
- **THEN** muestra el dashboard de cursos disponibles
- **AND** el routing no causa recarga de página

#### Scenario: Ruta de curso
- **WHEN** el usuario accede a `/course/:id`
- **THEN** muestra la vista del curso con layout de 3 columnas
- **AND** el ID del curso se extrae correctamente de la URL

#### Scenario: Ruta de unidad
- **WHEN** el usuario accede a `/course/:id/:unitId`
- **THEN** muestra la vista de la unidad específica
- **AND** los paneles se actualizan con el contenido de esa unidad

### Requirement: Modo oscuro global aplicado
El sistema SHALL tener modo oscuro global aplicado por default, inspirado en freeCodeCamp.

#### Scenario: Colores de modo oscuro aplicados
- **WHEN** la aplicación se renderiza
- **THEN** el fondo es oscuro (color slate/gray)
- **AND** el texto es claro (color white/gray-200)
- **AND** no hay toggle para cambiar a modo claro

#### Scenario: Variables CSS para tema
- **WHEN** se inspeccionan los estilos globales
- **THEN** las variables CSS de color están definidas en :root
- **AND** las variables usan valores de modo oscuro

### Requirement: Tipografía legible para lectura extensa
El sistema SHALL tener tipografía optimizada para lectura de contenido educativo extenso.

#### Scenario: Line-height y font-size apropiados
- **WHEN** el usuario lee contenido Markdown en TheoryPanel
- **THEN** el line-height es al menos 1.6 para legibilidad
- **AND** el font-size es al menos 16px para lectura cómoda
- **AND** la fuente es sans-serif (Inter o similar)

#### Scenario: Tipografía en modo oscuro
- **WHEN** el contenido se renderiza en modo oscuro
- **THEN** el contraste entre texto y fondo cumple WCAG AA
- **AND** no hay fatiga visual por lectura prolongada

### Requirement: Responsive design con sidebar colapsable
El sistema SHALL ser responsive en móviles con sidebar colapsable.

#### Scenario: Sidebar oculto en móvil
- **WHEN** la aplicación se renderiza en pantalla móvil (<768px)
- **THEN** el Sidebar está oculto por default
- **AND** un botón de menú [☰] está visible en el header
- **AND** el botón togglea el Sidebar al hacer click

#### Scenario: Layout de 2 columnas en móvil
- **WHEN** el Sidebar está oculto en móvil
- **THEN** el layout muestra solo 2 columnas (TheoryPanel | EditorPanel)
- **AND** TheoryPanel está arriba, EditorPanel abajo
- **AND** cada panel ocupa el 100% del ancho disponible

### Requirement: Header minimalista implementado
El sistema SHALL tener un header con logo y menú móvil para toggle de sidebar.

#### Scenario: Header visible en desktop
- **WHEN** la aplicación se renderiza en desktop
- **THEN** el header muestra el logo/nombre de la plataforma
- **AND** el header está fijo en la parte superior
- **AND** el menú móvil no es visible

#### Scenario: Header en móvil
- **WHEN** la aplicación se renderiza en móvil
- **THEN** el header muestra el logo y botón [☰]
- **AND** el botón [☰] abre/cierra el Sidebar
- **AND** el header usa menos espacio vertical
