# Spec Delta

## Purpose

Define el comportamiento del componente de quiz para unidades teorico-quiz, permitiendo a estudiantes responder preguntas de opción múltiple, recibir feedback visual y marcar la unidad como completada cuando todas las preguntas se responden correctamente.

## ADDED Requirements

### Requirement: Renderizar preguntas de opción múltiple
El sistema SHALL renderizar un quiz con múltiples preguntas de opción múltiple (2-4 opciones cada una) en el panel derecho del layout de 3 columnas cuando la unidad es de tipo `teorico-quiz`.

#### Scenario: Renderizado de quiz con múltiples preguntas
- **WHEN** el usuario navega a una unidad de tipo `teorico-quiz`
- **THEN** el sistema muestra todas las preguntas del quiz en el panel derecho
- **AND** cada pregunta muestra 2-4 opciones de selección con radio buttons
- **AND** el sistema muestra un contador de progreso (ej. "2/5 preguntas")

### Requirement: Validación de respuesta con botón
El sistema SHALL requerir que el usuario seleccione una opción y haga click en un botón "Verificar" para validar la respuesta, sin proporcionar feedback inmediato al seleccionar.

#### Scenario: Selección de opción sin feedback inmediato
- **WHEN** el usuario selecciona una opción de respuesta
- **THEN** el sistema NO muestra feedback de correcto/incorrecto
- **AND** el botón "Verificar" se habilita
- **AND** el usuario puede cambiar su selección antes de verificar

#### Scenario: Validación de respuesta
- **WHEN** el usuario selecciona una opción y hace click en "Verificar"
- **THEN** el sistema valida la respuesta contra el campo `correct` del JSON
- **AND** muestra feedback visual (verde para correcto, rojo para incorrecto)
- **AND** muestra la explicación de la respuesta si está disponible

### Requirement: Feedback visual y explicación
El sistema SHALL mostrar feedback visual inmediato después de verificar la respuesta, indicando si es correcta o incorrecta, y mostrar la explicación correspondiente si está disponible en el JSON.

#### Scenario: Respuesta correcta
- **WHEN** el usuario verifica una respuesta correcta
- **THEN** el sistema muestra feedback en color verde
- **AND** muestra el texto "¡Correcto!"
- **AND** muestra la explicación de la respuesta si está disponible
- **AND** marca la pregunta como completada

#### Scenario: Respuesta incorrecta
- **WHEN** el usuario verifica una respuesta incorrecta
- **THEN** el sistema muestra feedback en color rojo
- **AND** muestra el texto "Incorrecto. Intenta de nuevo."
- **AND** muestra la explicación de la respuesta si está disponible
- **AND** habilita un botón "Reintentar" para permitir al usuario responder nuevamente

### Requirement: Contador de progreso del quiz
El sistema SHALL mostrar un contador de progreso que indique cuántas preguntas han sido respondidas correctamente del total de preguntas en el quiz.

#### Scenario: Actualización del contador de progreso
- **WHEN** el usuario responde correctamente una pregunta
- **THEN** el contador de progreso se actualiza (ej. de "2/5" a "3/5")
- **AND** el contador refleja el número de preguntas completadas vs. total

### Requirement: Notificación de completado
El sistema SHALL invocar un callback `onComplete` cuando todas las preguntas del quiz han sido respondidas correctamente, para notificar al componente padre que la unidad está lista para ser marcada como completada.

#### Scenario: Completado de todas las preguntas
- **WHEN** el usuario responde correctamente todas las preguntas del quiz
- **THEN** el sistema invoca el callback `onComplete`
- **AND** el componente padre puede marcar la unidad como completada en localStorage

### Requirement: Persistencia de progreso
El sistema SHALL marcar la unidad como completada en localStorage cuando todas las preguntas del quiz se responden correctamente, mediante integración con el hook `useProgress`.

#### Scenario: Guardado de progreso en localStorage
- **WHEN** el usuario completa todas las preguntas del quiz
- **THEN** el sistema marca la unidad como completada en localStorage
- **AND** el progreso persiste entre sesiones del navegador
- **AND** si localStorage falla, el sistema muestra un mensaje de error al usuario

### Requirement: Reintentos sin penalización
El sistema SHALL permitir al usuario reintentar responder preguntas incorrectas sin penalización, sin límite de intentos.

#### Scenario: Reintento de pregunta incorrecta
- **WHEN** el usuario responde incorrectamente una pregunta
- **THEN** el sistema muestra un botón "Reintentar"
- **AND** al hacer click, limpia la selección y permite al usuario responder nuevamente
- **AND** no hay límite de intentos

### Requirement: Integración con EditorPanel
El sistema SHALL integrar el QuizComponent con el EditorPanel para renderizar condicionalmente cuando `unit.type === 'teorico-quiz'`.

#### Scenario: Renderizado condicional en EditorPanel
- **WHEN** el EditorPanel recibe una unidad con `type === 'teorico-quiz'`
- **THEN** el sistema renderiza el QuizComponent con las preguntas del quiz
- **WHEN** el EditorPanel recibe una unidad con `type === 'laboratorio'`
- **THEN** el sistema renderiza el LabComponent (no el QuizComponent)
