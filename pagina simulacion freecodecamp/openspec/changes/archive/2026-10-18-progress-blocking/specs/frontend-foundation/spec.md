# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
