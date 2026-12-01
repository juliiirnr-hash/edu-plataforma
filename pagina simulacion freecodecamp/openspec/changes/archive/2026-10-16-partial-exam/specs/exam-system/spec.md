# Spec Delta

## Purpose

Permite rendir exámenes parciales por curso con corrección al final, puntaje contra nota de aprobación e intentos guardados, sin backend.

## ADDED Requirements

### Requirement: Página de examen por bloque
El sistema SHALL ofrecer la ruta `/course/:id/exam/:examId` que carga el bloque de examen del JSON del curso y presenta sus preguntas (quiz y SQL) en modo examen.

#### Scenario: Examen con preguntas mixtas
- **WHEN** el usuario accede a un examen con preguntas quiz y SQL
- **THEN** ve todas las preguntas con sus consignas y datasets
- **AND** puede responder en cualquier orden antes de enviar

#### Scenario: Examen inexistente muestra error
- **WHEN** el `examId` no existe en el curso
- **THEN** se muestra un mensaje de error descriptivo
- **AND** la aplicación no queda en pantalla en blanco

### Requirement: Corrección solo al enviar
El sistema SHALL validar todas las respuestas únicamente al enviar el examen, nunca durante su resolución.

#### Scenario: Sin feedback durante el examen
- **WHEN** el usuario responde preguntas sin haber enviado
- **THEN** no ve si son correctas o incorrectas
- **AND** puede cambiar sus respuestas libremente

#### Scenario: Pregunta SQL evaluada al enviar
- **WHEN** se envía el examen con una respuesta SQL
- **THEN** se ejecuta contra el dataset con el motor de test suite
- **AND** vale por resultado, no por texto exacto

### Requirement: Puntaje e intentos guardados
El sistema SHALL calcular el puntaje (respuestas correctas / totales), compararlo con `passingScore` y guardar el intento con fecha y resultado.

#### Scenario: Aprobado y desaprobado
- **WHEN** el puntaje alcanza `passingScore`
- **THEN** el intento se guarda como aprobado y se muestra feedback positivo
- **WHEN** no lo alcanza
- **THEN** se guarda como no aprobado y se ofrece Reintentar

#### Scenario: Reintento empieza limpio
- **WHEN** el usuario reintenta tras desaprobar
- **THEN** las respuestas vuelven a vacío
- **AND** el nuevo intento reemplaza al anterior guardado
