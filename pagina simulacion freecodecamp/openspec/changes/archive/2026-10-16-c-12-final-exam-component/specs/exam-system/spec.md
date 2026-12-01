# Spec Delta

## ADDED Requirements

### Requirement: Examen final requiere todas las unidades completadas
El sistema SHALL permitir el acceso al examen final únicamente cuando todas las unidades del curso estén marcadas como completadas en el progreso del usuario.

#### Scenario: Examen final bloqueado por unidades incompletas
- **WHEN** el usuario intenta acceder al examen final sin haber completado todas las unidades
- **THEN** se muestra un mensaje indicando qué unidades faltan completar
- **AND** el examen no se carga

#### Scenario: Examen final desbloqueado tras completar todas las unidades
- **WHEN** el usuario completa la última unidad del curso
- **THEN** se muestra un botón para rendir el examen final
- **AND** al hacer click se carga el examen final

### Requirement: Examen final cubre todas las unidades del curso
El sistema SHALL incluir en el examen final preguntas representativas de todas las unidades del curso, no solo la suma de exámenes parciales.

#### Scenario: Examen final con cobertura completa
- **WHEN** se carga el examen final
- **THEN** las preguntas cubren temas de todas las unidades del curso
- **AND** al menos una pregunta por unidad está presente

### Requirement: Curso marcado como completado al aprobar examen final
El sistema SHALL marcar el curso como completado en localStorage cuando el usuario aprueba el examen final (puntaje ≥ passingScore).

#### Scenario: Curso completado tras aprobar examen final
- **WHEN** el usuario aprueba el examen final con puntaje ≥ passingScore
- **THEN** el curso se marca como completado en el progreso del usuario
- **AND** se registra la fecha de completitud (completedAt)
- **AND** se muestra pantalla de felicitación

#### Scenario: Curso no completado tras desaprobar examen final
- **WHEN** el usuario desaprueba el examen final con puntaje < passingScore
- **THEN** el curso permanece como "en progreso"
- **AND** se ofrece la opción de reintentar el examen

### Requirement: Pantalla de felicitación al completar curso
El sistema SHALL mostrar una pantalla de felicitación con badge opcional de certificación cuando el usuario aprueba el examen final.

#### Scenario: Felicitación con badge
- **WHEN** el usuario aprueba el examen final
- **THEN** se muestra mensaje de felicitación
- **AND** se muestra badge visual de certificación
- **AND** se ofrece opción de volver al catálogo de cursos
