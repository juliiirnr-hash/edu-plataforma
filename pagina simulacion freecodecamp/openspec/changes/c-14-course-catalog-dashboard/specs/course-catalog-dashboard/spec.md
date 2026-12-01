# Spec Delta

## Purpose

Permite a los usuarios descubrir, filtrar y ver el progreso de todos los cursos disponibles en la plataforma.

## ADDED Requirements

### Requirement: Catalog registry exists
El sistema SHALL proporcionar un archivo `courses.json` que actúa como registro maestro de todos los cursos disponibles en la plataforma.

#### Scenario: Registry loads successfully
- **WHEN** el sistema carga `courses.json`
- **THEN** retorna un array de cursos con metadata (id, título, file, categoría, nivel)

#### Scenario: Registry is malformed
- **WHEN** `courses.json` tiene formato inválido
- **THEN** el sistema muestra un error user-friendly en el Dashboard

### Requirement: Dashboard displays course catalog
El sistema SHALL mostrar en el Dashboard una lista de todos los cursos disponibles con su metadata completa.

#### Scenario: Dashboard loads with courses
- **WHEN** el usuario accede a la ruta `/`
- **THEN** el Dashboard muestra cards de curso con título, descripción, categoría, nivel y horas estimadas

#### Scenario: Dashboard loading state
- **WHEN** el catálogo está cargando
- **THEN** el Dashboard muestra un indicador de carga

#### Scenario: Dashboard error state
- **WHEN** el catálogo falla al cargar
- **THEN** el Dashboard muestra un mensaje de error

### Requirement: Dashboard filters courses
El sistema SHALL permitir filtrar cursos por categoría y dificultad.

#### Scenario: Filter by category
- **WHEN** el usuario selecciona una categoría (ej. "database")
- **THEN** el Dashboard muestra solo cursos de esa categoría

#### Scenario: Filter by difficulty
- **WHEN** el usuario selecciona una dificultad (ej. "beginner")
- **THEN** el Dashboard muestra solo cursos de esa dificultad

#### Scenario: Clear filters
- **WHEN** el usuario limpia los filtros
- **THEN** el Dashboard muestra todos los cursos disponibles

### Requirement: Dashboard shows progress indicators
El sistema SHALL mostrar indicadores visuales de progreso para cada curso basado en el progreso guardado en localStorage.

#### Scenario: Course not started
- **WHEN** un curso no tiene progreso guardado
- **THEN** el Dashboard muestra el curso como "No iniciado"

#### Scenario: Course in progress
- **WHEN** un curso tiene al menos una unidad completada
- **THEN** el Dashboard muestra el progreso (ej. "3/10 unidades completadas")

#### Scenario: Course completed
- **WHEN** un curso tiene todas las unidades completadas y examen final aprobado
- **THEN** el Dashboard muestra el curso como "Completado" con badge

### Requirement: Course card navigation
El sistema SHALL permitir navegar desde el Dashboard a la vista de detalle de un curso.

#### Scenario: Click on course card
- **WHEN** el usuario hace click en una card de curso
- **THEN** el sistema navega a `/course/:id`
