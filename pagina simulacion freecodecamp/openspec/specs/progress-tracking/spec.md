# progress-tracking Specification

## Purpose
Persiste el progreso del usuario por curso en el navegador para que la navegación recuerde el avance entre sesiones sin necesidad de backend ni autenticación.

## Requirements

### Requirement: Progreso por curso persistido en localStorage
El sistema SHALL persistir el progreso de cada curso (unidades completadas y unidad actual) en localStorage, validado con esquemas Zod.

#### Scenario: Progreso guardado al navegar
- **WHEN** el usuario abre una unidad de un curso
- **THEN** el sistema guarda esa unidad como unidad actual del curso
- **AND** el dato persiste al recargar la página

#### Scenario: Progreso ausente inicia vacío
- **WHEN** no existe progreso guardado para un curso
- **THEN** el sistema parte de cero unidades completadas
- **AND** la primera unidad del curso es la unidad actual

#### Scenario: Storage no disponible no rompe la app
- **WHEN** localStorage falla (modo privado, cuota llena, JSON corrupto)
- **THEN** la aplicación sigue funcionando con progreso en memoria para la sesión
- **AND** no se muestra ningún error bloqueante al usuario

### Requirement: Unidad actual restaurada al entrar al curso
El sistema SHALL restaurar la última unidad visitada cuando el usuario entra a un curso sin unidad específica en la URL.

#### Scenario: Entrada al curso redirige a la unidad actual
- **WHEN** el usuario accede a `/course/:id` y existe una unidad actual guardada
- **THEN** la aplicación navega a la ruta de esa unidad
- **AND** no hay recarga de página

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
