# backend-foundation Specification

## Purpose
Proveer un servidor backend con base de datos relacional para persistencia de usuarios, cursos, progreso y archivos subidos, preparando la arquitectura para Fase 2 (generación de cursos con LLM, autenticación JWT).

## Requirements

### Requirement: Servidor backend Express + TypeScript
El sistema SHALL tener un servidor backend escrito en TypeScript con Express corriendo en `edu-platform/backend/`.

#### Question: Servidor backend inicia sin errores
- **WHEN** se ejecuta `npm run dev` en `edu-platform/backend/`
- **THEN** el servidor inicia y escucha en el puerto configurado (ej. 3001)
- **AND** responde a peticiones HTTP en `http://localhost:3001`

### Requirement: Esquema de base de datos con Prisma y PostgreSQL
El sistema SHALL tener un esquema Prisma con tablas para usuarios, cursos, progreso y archivos subidos.

#### Scenario: Tablas de base de datos creadas
- **WHEN** se ejecuta `npx prisma migrate dev`
- **THEN** se crean las tablas `users`, `courses`, `progress`, `uploads` en PostgreSQL
- **AND** cada tabla tiene las columnas definidas en el schema

### Requirement: Endpoint de salud (health check)
El sistema SHALL exponer un endpoint `GET /api/health` que devuelva estado 200.

#### Scenario: Health check responde OK
- **WHEN** se hace `GET /api/health`
- **THEN** el servidor responde con status 200
- **AND** el cuerpo indica que el servicio está operativo (ej. `{ status: 'ok' }`)

### Requirement: Listar cursos disponibles
El sistema SHALL exponer `GET /api/courses` para listar los cursos registrados.

#### Scenario: Listado de cursos
- **WHEN** se hace `GET /api/courses`
- **THEN** el servidor responde con un array de cursos con al menos `id`, `title` y `category`
- **AND** los cursos devueltos coinciden con los registrados en la base de datos

### Requirement: Obtener un curso por ID
El sistema SHALL exponer `GET /api/courses/:id` para obtener el detalle de un curso.

#### Scenario: Curso existente se obtiene por ID
- **WHEN** se hace `GET /api/courses/:id` con un ID válido
- **THEN** el servidor responde con status 200 y los datos del curso
- **AND** los datos incluyen unidades y contenido del curso

#### Scenario: Curso inexistente devuelve error
- **WHEN** se hace `GET /api/courses/:id` con un ID inexistente
- **THEN** el servidor responde con status 404

### Requirement: Guardar progreso de usuario
El sistema SHALL exponer `POST /api/progress` para guardar el progreso de un usuario en un curso.

#### Scenario: Progreso guardado correctamente
- **WHEN** se hace `POST /api/progress` con `userId`, `courseId`, `completedUnits` y `currentUnit`
- **THEN** el servidor guarda el progreso y responde con status 200
- **AND** una consulta posterior devuelve el progreso guardado

### Requirement: Obtener progreso de usuario por curso
El sistema SHALL exponer `GET /api/progress/:userId/:courseId` para obtener el progreso guardado.

#### Scenario: Progreso obtenido por usuario y curso
- **WHEN** se hace `GET /api/progress/:userId/:courseId` con datos existentes
- **THEN** el servidor responde con status 200 y el progreso del usuario en ese curso

#### Scenario: Progreso inexistente devuelve vacío o 404
- **WHEN** se hace `GET /api/progress/:userId/:courseId` sin progreso previo
- **THEN** el servidor responde con status 404 o con un objeto de progreso vacío

### Requirement: Subida de archivos
El sistema SHALL exponer `POST /api/upload` para subir archivos (PDF, DOCX, TXT) preparando la generación de cursos.

#### Scenario: Archivo subido correctamente
- **WHEN** se hace `POST /api/upload` con un archivo válido
- **THEN** el servidor guarda el archivo y responde con status 200 y la ruta del archivo guardado

#### Scenario: Archivo no permitido es rechazado
- **WHEN** se hace `POST /api/upload` con un tipo de archivo no permitido (ej. .exe)
- **THEN** el servidor responde con status 400 y un mensaje de error

### Requirement: Validación de entrada con Zod
El sistema SHALL validar todos los payloads de entrada con esquemas Zod.

#### Scenario: Payload inválido devuelve error 400
- **WHEN** se hace una petición con un body que no cumple el esquema esperado
- **THEN** el servidor responde con status 400 y detalla los errores de validación
