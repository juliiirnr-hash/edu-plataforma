# Spec Delta

## MODIFIED Requirements

### Requirement: API de marcado de unidad completada
El sistema SHALL marcar una unidad como completada cuando el usuario aprueba su quiz, y el Sidebar SHALL reflejarlo en vivo sin necesidad de navegar.

#### Scenario: Unidad marcada persiste
- **WHEN** se marca una unidad como completada
- **THEN** su id se agrega a las unidades completadas del curso
- **AND** el cambio persiste en localStorage

#### Scenario: Aprobar el quiz marca la unidad en vivo
- **WHEN** el usuario responde correctamente todas las preguntas del quiz de la unidad
- **THEN** la unidad se marca como completada
- **AND** el Sidebar muestra el indicador de completada sin recargar ni navegar

#### Scenario: Completar dos veces no duplica
- **WHEN** se marca como completada una unidad ya completada
- **THEN** las unidades completadas no contienen duplicados
- **AND** el Sidebar no cambia visualmente
