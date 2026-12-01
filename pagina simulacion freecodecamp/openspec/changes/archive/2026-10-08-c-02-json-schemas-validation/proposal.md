# Proposal

## Why

El MVP de la plataforma educativa consume contenido JSON directamente desde archivos (cursos, unidades, exámenes, progreso). Sin validación runtime, hay riesgo de errores de tipo silenciosos que causan bugs en producción. Necesitamos una capa de validación con Zod para asegurar type safety en el boundary de datos y proporcionar mensajes de error claros cuando el contenido no cumpla el esquema esperado.

## What Changes

- Definir esquemas Zod para todas las entidades del modelo de datos:
  - `CourseSchema`: estructura completa de un curso (unidades, exámenes)
  - `UnitSchema`: unidades con unión discriminada para tipos teorico-quiz/laboratorio
  - `QuizItemSchema`: preguntas de opción múltiple (con campo `type` agregado)
  - `DatasetSchema`: schema SQL + data SQL para laboratorios
  - `TestItemSchema`: tests individuales con expected results
  - `ExamSchema`: exámenes parciales y final con mezcla de preguntas
  - `ProgressSchema`: progreso de usuario en localStorage
- Derivar tipos TypeScript con `z.infer<>` para uso en toda la aplicación
- Crear funciones de validación helper:
  - `validateCourse(data: unknown): Course` - valida y retorna tipo seguro
  - `validateProgress(data: unknown): Progress` - valida datos de localStorage
- Escribir tests unitarios para validación de casos válidos e inválidos

## Capabilities

### New Capabilities
- `json-schema-validation`: Capacidad de validación runtime de datos JSON con Zod para todas las entidades del dominio (cursos, unidades, exámenes, progreso). Incluye esquemas, tipos derivados y funciones de validación helper.

### Modified Capabilities
- Ninguna

## Impact

- **Frontend**: Introduce dependencia Zod (ya planificada en C-01) y estructura de directorios `src/schemas/`
- **Services**: C-03 (course-loader-service) dependerá de estos esquemas para validar contenido al cargar
- **Storage**: C-10 (progress-tracking) usará `ProgressSchema` para validar datos de localStorage
- **Tests**: Habilita testing de validación de datos con tests unitarios enfocados en edge cases
