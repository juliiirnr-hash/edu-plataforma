# frontend-foundation

## Purpose

Establece la configuración base del frontend (Vite, React, TypeScript, Tailwind) para soportar el desarrollo de la plataforma educativa.

## Requirements

### Requirement: Proyecto Vite + React + TypeScript inicializado
El sistema SHALL tener un proyecto Vite con React 18+ y TypeScript configurado en `edu-platform/frontend/`.

#### Scenario: Proyecto inicializado correctamente
- **WHEN** se ejecuta `npm run dev` en `edu-platform/frontend/`
- **THEN** el servidor de desarrollo inicia sin errores
- **AND** la aplicación React renderiza en el navegador

### Requirement: TypeScript strict mode habilitado
El sistema SHALL tener `tsconfig.json` con `strict: true` habilitado.

#### Scenario: Compilación TypeScript estricta
- **WHEN** se compila el proyecto con TypeScript
- **THEN** cualquier tipo `any` causa error de compilación
- **AND** todas las variables deben tener tipos explícitos o inferidos

### Requirement: Path aliases configurados
El sistema SHALL tener path aliases configurados con `@/` apuntando a `src/`.

#### Scenario: Import con path alias funciona
- **WHEN** se importa un componente usando `@/components/Button`
- **THEN** TypeScript resuelve la importación correctamente
- **AND** no hay errores de "module not found"

### Requirement: Tailwind CSS configurado en modo oscuro
El sistema SHALL tener Tailwind CSS configurado con modo oscuro hardcoded por default.

#### Scenario: Tailwind modo oscuro aplica
- **WHEN** se renderiza un componente con clases Tailwind
- **THEN** las clases se aplican en modo oscuro
- **AND** no hay toggle de tema configurable

### Requirement: Dependencias base instaladas
El sistema SHALL tener las siguientes dependencias instaladas: react-router-dom, @monaco-editor/react, react-markdown, zod, @noeg/uselocalstorage.

#### Scenario: Dependencias disponibles en package.json
- **WHEN** se lee `package.json`
- **THEN** todas las dependencias base están listadas
- **AND** `npm install` las instala sin errores

### Requirement: Estructura de directorios creada
El sistema SHALL tener la siguiente estructura en `src/`: components/, hooks/, services/, schemas/, types/.

#### Scenario: Directorios existen
- **WHEN** se lista el contenido de `src/`
- **THEN** existen las carpetas components/, hooks/, services/, schemas/, types/

### Requirement: Backend esqueleto creado
El sistema SHALL tener una carpeta `edu-platform/backend/` con package.json básico, sin implementación funcional.

#### Scenario: Backend folder existe
- **WHEN** se verifica `edu-platform/backend/`
- **THEN** la carpeta existe
- **AND** contiene package.json básico
- **AND** no hay código funcional implementado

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
El sistema SHALL tener un Sidebar que muestra las unidades reales del curso (cargadas vía el servicio de carga de contenido) con indicadores de estado derivados del progreso persistido y bloqueo por examen previo.

#### Scenario: Sidebar muestra unidades
- **WHEN** el Sidebar se renderiza para un curso
- **THEN** muestra la lista de unidades del curso ordenadas por `order` con sus títulos reales
- **AND** cada unidad tiene un indicador de estado (pendiente, completada, bloqueada) derivado del progreso y de los exámenes aprobados
- **AND** las unidades navegables (no bloqueadas) se pueden abrir sin recarga de página
- **AND** las unidades bloqueadas muestran un candado y no son navegables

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

### Requirement: Mensaje de bloqueo con enlace al examen
El sistema SHALL mostrar, cuando una unidad está bloqueada por examen pendiente, un mensaje claro y un botón que navegue directamente a la ruta del examen correspondiente.

#### Scenario: Botón de navegación al examen
- **WHEN** se muestra el mensaje de bloqueo por examen parcial 1
- **THEN** hay un botón que lleva a `/course/:id/exam/partial-1`
- **WHEN** se muestra el mensaje de bloqueo por examen final
- **THEN** hay un botón que lleva a `/course/:id/exam/final`

### Requirement: Bloqueo de avance por examen previo
El sistema SHALL impedir el acceso a unidades que requieren haber aprobado un examen parcial o final previo, y mostrar un mensaje descriptivo con el examen pendiente.

#### Scenario: Unidad 4 bloqueada sin aprobar Examen Parcial 1
- **WHEN** el usuario intenta acceder a la unidad 4 sin haber aprobado el Examen Parcial 1
- **THEN** la aplicación muestra un mensaje: "Debes aprobar Examen Parcial 1 para continuar"
- **AND** ofrece un botón para navegar directamente al examen parcial 1

#### Scenario: Unidad 8 bloqueada sin aprobar Examen Parcial 2
- **WHEN** el usuario intenta acceder a la unidad 8 sin haber aprobado el Examen Parcial 2
- **THEN** la aplicación muestra un mensaje: "Debes aprobar Examen Parcial 2 para continuar"
- **AND** ofrece un botón para navegar directamente al examen parcial 2

#### Scenario: Última unidad bloqueada sin aprobar Examen Final
- **WHEN** el usuario intenta acceder a la última unidad del curso sin haber aprobado el Examen Final
- **THEN** la aplicación muestra un mensaje: "Debes aprobar el Examen Final para completar el curso"
- **AND** ofrece un botón para navegar directamente al examen final

#### Scenario: Regla secuencial de unidades
- **WHEN** el usuario intenta acceder a una unidad N sin haber completado las unidades 1 a N-1
- **THEN** la aplicación impide el acceso y muestra un mensaje indicando que debe completar las unidades previas primero

#### Scenario: Unidad desbloqueada tras aprobar examen
- **WHEN** el usuario aprueba el Examen Parcial 1 y luego intenta acceder a la unidad 4
- **THEN** la unidad 4 se desbloquea y es navegable normalmente
