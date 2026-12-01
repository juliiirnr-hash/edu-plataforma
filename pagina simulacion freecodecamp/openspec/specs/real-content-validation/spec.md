# real-content-validation Specification

## Purpose
Completar el contenido real de los cursos (BD1 MySQL y BD2 PostgreSQL+NoSQL) basado en `archivos_cursos/`, con teoría en Markdown, quizzes, laboratorios, exámenes parciales y final, validados contra `CourseSchema`.

## Requirements

### Requirement: Contenido real de curso BD1 (Bases de Datos 1 - MySQL)
El sistema SHALL tener un curso completo `bd1-mysql.json` con 10 unidades basadas en `archivos_cursos/curso-basededatos1/`, incluyendo teoría Markdown, quizzes de opción múltiple, laboratorios con datasets y test suites, y exámenes parciales en unidades 4 y 8.

#### Scenario: BD1 tiene 10 unidades con contenido real
- **WHEN** se carga `bd1-mysql.json`
- **THEN** tiene exactamente 10 unidades ordenadas del 1 al 10
- **AND** cada unidad tiene título, tipo (`teorico-quiz` o `laboratorio`), y contenido Markdown no vacío

#### Scenario: BD1 unidad 4 es examen parcial 1
- **WHEN** se accede a la unidad 4 de BD1
- **THEN** es de tipo `teorico-quiz` con quiz de evaluación parcial
- **AND** el examen parcial 1 cubre unidades 1-4

#### Scenario: BD1 unidad 8 es examen parcial 2
- **WHEN** se accede a la unidad 8 de BD1
- **THEN** es de tipo `teorico-quiz` con quiz de evaluación parcial
- **AND** el examen parcial 2 cubre unidades 5-8

#### Scenario: BD1 unidad 10 es examen final
- **WHEN** se accede a la unidad 10 de BD1
- **THEN** es de tipo `teorico-quiz` con examen final acumulativo
- **AND** el examen final cubre todas las 10 unidades

### Requirement: Contenido real de curso BD2 (Bases de Datos 2 - PostgreSQL + NoSQL)
El sistema SHALL tener un curso completo `bd2-postgres-nosql.json` con 10 unidades basadas en `archivos_cursos/curso-basededatos2/`, incluyendo teoría Markdown, quizzes, laboratorios con datasets de PostgreSQL y NoSQL, y exámenes parciales en unidades 4 y 8.

#### Scenario: BD2 tiene 10 unidades con contenido real
- **WHEN** se carga `bd2-postgres-nosql.json`
- **THEN** tiene exactamente 10 unidades ordenadas del 1 al 10
- **AND** cada unidad tiene título, tipo (`teorico-quiz` o `laboratorio`), y contenido Markdown no vacío

#### Scenario: BD2 unidades de laboratorio tienen dataset y testSuite
- **WHEN** una unidad de BD2 es de tipo `laboratorio`
- **THEN** su contenido incluye `dataset` (schema + data) y `testSuite` (consultas SQL con resultados esperados)
- **AND** cada test de la suite tiene `query` y `expected` para validación automática

### Requirement: Validación de contenido de curso con Zod
El sistema SHALL validar que cualquier JSON de curso cumpla con `CourseSchema` antes de ser considerado válido para renderizar.

#### Scenario: Curso válido pasa la validación
- **WHEN** se valida `bd1-mysql.json` o `bd2-postgres-nosql.json` con `CourseSchema`
- **THEN** la validación pasa sin errores
- **AND** el objeto devuelto es tipado como `Course`

#### Scenario: Curso inválido falla con mensaje descriptivo
- **WHEN** un JSON de curso falta unidades o tiene tipo de contenido incorrecto
- **THEN** `CourseSchema.parse()` lanza un error con el campo y ruta del problema
- **AND** el curso no se renderiza en el frontend
