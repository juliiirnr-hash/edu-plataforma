# 03. Actores y Roles

## Actores del Sistema

### 1. Estudiante (Usuario Principal)

**Descripción:** Usuario que aprende bases de datos a través de la plataforma. Puede ser principiante, estudiante, o profesional haciendo un cambio de carrera.

**Responsabilidades:**
- Navegar por el catálogo de cursos
- Completar unidades teóricas y quizzes
- Resolver laboratorios con SQL
- Aprobar exámenes parciales y finales
- Rastrear su propio progreso
- (Fase 2) Subir material propio para generar cursos

**Permisos:**
- ✅ Ver catálogo de cursos
- ✅ Acceder a contenido de cursos
- ✅ Guardar progreso en localStorage
- ✅ (Fase 2) Subir material para generación
- ✅ (Fase 2) Editar cursos generados por sí mismo
- ❌ Eliminar cursos del catálogo
- ❌ Editar cursos de otros usuarios
- ❌ Acceder a panel de administración

**Rutas públicas (sin autenticación en MVP):**
- `/` - Home / Dashboard de cursos
- `/courses` - Catálogo de cursos
- `/courses/:id` - Vista de detalle de curso
- `/courses/:id/units/:unitId` - Vista de unidad específica
- `/courses/:id/exam/partial/:block` - Examen parcial
- `/courses/:id/exam/final` - Examen final

### 2. Autor de Contenido (Admin)

**Descripción:** Usuario con permisos para crear, editar y gestionar cursos en el catálogo. En MVP, puede ser el mismo equipo de desarrollo con acceso directo a los archivos JSON.

**Responsabilidades:**
- Crear nuevos cursos en JSON
- Definir estructura de unidades
- Escribir contenido teórico
- Crear quizzes de opción múltiple
- Diseñar laboratorios con test suites
- Definir exámenes parciales y finales
- Validar que el contenido cumpla con esquemas Zod
- (Fase 2) Revisar y aprobar cursos generados por IA

**Permisos:**
- ✅ Todo lo que puede hacer el Estudiante
- ✅ Crear nuevos cursos (editando JSON directamente en MVP)
- ✅ Editar cursos existentes
- ✅ Eliminar cursos del catálogo
- ✅ Ver estadísticas de uso (Fase 2)
- ✅ (Fase 2) Aprobar/rechazar cursos generados
- ❌ (MVP) Modificar progreso de otros usuarios

**Rutas protegidas (requieren autenticación en Fase 2):**
- `/admin` - Panel de administración
- `/admin/courses` - Gestión de cursos
- `/admin/courses/new` - Crear nuevo curso
- `/admin/courses/:id/edit` - Editar curso
- `/admin/courses/:id/delete` - Eliminar curso
- `/admin/stats` - Estadísticas de uso (Fase 2)
- `/admin/review` - Revisión de cursos generados (Fase 2)

### 3. Sistema (Automático)

**Descripción:** Componentes del sistema que ejecutan acciones automáticas sin intervención humana directa.

**Responsabilidades:**
- Validar esquemas JSON con Zod al cargar contenido
- Persistir progreso en localStorage con try/catch
- Ejecutar queries SQL en laboratorios
- Comparar resultados de SQL con expected
- (Fase 2) Procesar documentos subidos (PDF, DOCX)
- (Fase 2) Generar contenido vía LLM
- (Fase 2) Enviar archivos a Storage
- (Fase 2) Manejar cola de tareas asíncronas

**Permisos:**
- ✅ Leer/escribir localStorage
- ✅ Ejecutar validaciones Zod
- ✅ Llamar a APIs externas (LLM, Storage)
- ✅ Acceder a base de datos (Fase 2)
- ❌ Modificar progreso de usuarios (salvo por acción del usuario)
- ❌ Generar contenido sin solicitud del usuario

## Tabla RBAC (Role-Based Access Control)

| Rol | Ver Cursos | Completar Cursos | Crear Cursos | Editar Cursos | Eliminar Cursos | Subir Material | Revisar Generados | Ver Stats |
|-----|------------|------------------|--------------|---------------|-----------------|----------------|-------------------|-----------|
| Estudiante | ✅ | ✅ | ❌ | ❌ (solo propios en Fase 2) | ❌ | ✅ (Fase 2) | ❌ | ❌ |
| Autor | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ (Fase 2) | ✅ (Fase 2) | ✅ (Fase 2) |
| Sistema | ✅ | - | - | - | - | ✅ (Fase 2) | - | - |

**Notas:**
- En MVP, "Autor" es el equipo de desarrollo con acceso directo a archivos JSON
- En Fase 2, "Autor" puede ser un rol autenticado con JWT
- "Sistema" es un rol técnico, no un usuario humano

## Permisos Detallados por Endpoint

### Frontend Routes (Client-side)

| Ruta | Estudiante | Autor | Sistema |
|------|------------|-------|---------|
| `/` | ✅ | ✅ | - |
| `/courses` | ✅ | ✅ | - |
| `/courses/:id` | ✅ | ✅ | - |
| `/courses/:id/units/:unitId` | ✅ | ✅ | - |
| `/courses/:id/exam/partial/:block` | ✅ | ✅ | - |
| `/courses/:id/exam/final` | ✅ | ✅ | - |
| `/admin/*` | ❌ | ✅ (Fase 2) | - |

### Backend API Routes

| Endpoint | Método | Estudiante | Autor | Sistema |
|----------|--------|------------|-------|---------|
| `/api/courses` | GET | ✅ | ✅ | ✅ |
| `/api/courses/:id` | GET | ✅ | ✅ | ✅ |
| `/api/courses/:id/units` | GET | ✅ | ✅ | ✅ |
| `/api/courses/:id/units/:unitId` | GET | ✅ | ✅ | ✅ |
| `/api/validate` | POST | ✅ | ✅ | ✅ |
| `/api/upload` | POST | ✅ (Fase 2) | ✅ (Fase 2) | ✅ (Fase 2) |
| `/api/generate-course` | POST | ✅ (Fase 2) | ✅ (Fase 2) | ✅ (Fase 2) |
| `/api/generated-courses` | GET | ✅ (solo propios, Fase 2) | ✅ (todos, Fase 2) | ✅ (Fase 2) |
| `/api/generated-courses/:id` | PUT | ✅ (solo propios, Fase 2) | ✅ (todos, Fase 2) | ✅ (Fase 2) |
| `/api/publish-course` | POST | ✅ (solo propios, Fase 2) | ✅ (todos, Fase 2) | ✅ (Fase 2) |
| `/admin/courses` | POST | ❌ | ✅ (Fase 2) | - |
| `/admin/courses/:id` | PUT | ❌ | ✅ (Fase 2) | - |
| `/admin/courses/:id` | DELETE | ❌ | ✅ (Fase 2) | - |
| `/admin/stats` | GET | ❌ | ✅ (Fase 2) | - |
| `/admin/review` | GET | ❌ | ✅ (Fase 2) | - |
| `/admin/review/:id/approve` | POST | ❌ | ✅ (Fase 2) | - |
| `/admin/review/:id/reject` | POST | ❌ | ✅ (Fase 2) | - |

## Autenticación y Autorización

### MVP (Fase 1)

**Estado:** Sin autenticación formal
- Progreso es local por usuario (localStorage)
- No hay login/logout
- No hay separación entre usuarios
- El "Autor" es el equipo de desarrollo con acceso a archivos JSON

**Limitaciones:**
- Un usuario no puede acceder a su progreso desde otro dispositivo
- No hay colaboración entre usuarios
- No hay control de acceso a rutas admin

### Fase 2

**Estado:** Autenticación con JWT
- Login con email/password o OAuth (Google, GitHub)
- JWT tokens para autenticación stateless
- Roles definidos en token payload
- Progreso guardado en base de datos PostgreSQL asociado a user_id

**Flujo de autenticación:**
1. Usuario hace login → backend valida credenciales
2. Backend genera JWT con payload: `{ userId, email, role, exp }`
3. Frontend guarda JWT en localStorage o cookie httpOnly
4. Cada request a API incluye JWT en header `Authorization: Bearer <token>`
5. Backend valida JWT en middleware antes de procesar request

**Autorización:**
- Middleware verifica `role` en JWT
- Si rol no tiene permiso para endpoint → 403 Forbidden
- Si JWT expiró → 401 Unauthorized → frontend pide re-login

## Flujos de Usuario

### Flujo 1: Estudiante Completa Unidad Teórica

1. Estudiante navega a `/courses/:id/units/:unitId`
2. Frontend carga contenido de JSON (via API o directo)
3. Si unidad es `teorico-quiz`:
   - Renderiza explicación en Markdown
   - Renderiza quiz de opción múltiple
4. Estudiante responde quiz
5. Frontend valida respuesta (localmente o via API)
6. Si correcto → marca unidad como completada en localStorage
7. Si incorrecto → muestra feedback detallado

### Flujo 2: Estudiante Completa Laboratorio

1. Estudiante navega a laboratorio
2. Frontend renderiza Monaco Editor + consigna + dataset
3. Estudiante escribe query SQL
4. Frontend envía query a `/api/validate` (o valida localmente en MVP)
5. Backend ejecuta query en base de datos (o frontend simula en MVP)
6. Backend compara resultados con expected
7. Si match → marca laboratorio como completado
8. Si no match → muestra diferencia en test suite

### Flujo 3: Estudiante Rinde Examen Parcial

1. Estudiante completa 4 unidades → sistema detecta bloque
2. Sistema muestra mensaje: "Completa el examen parcial para continuar"
3. Estudiante navega a `/courses/:id/exam/partial/:block`
4. Sistema presenta examen (quizzes + práctica)
5. Estudiante responde todas las preguntas
6. Sistema califica examen
7. Si aprueba (ej. ≥ 70%) → desbloquea siguientes unidades
8. Si no aprueba → permite reintentar (sin límite en MVP)

### Flujo 4: Usuario Genera Curso (Fase 2)

1. Usuario hace login
2. Usuario navega a `/upload` o botón "Crear curso desde material"
3. Usuario sube archivo (PDF, DOCX, TXT)
4. Backend guarda archivo en Storage
5. Backend extrae texto con parser
6. Backend envía texto a LLM con prompt estructurado
7. LLM genera: unidades, teoría, quizzes, laboratorios, exámenes
8. Si material incompleto → LLM enriquece automáticamente
9. Backend guarda curso generado en DB (estado: `draft`)
10. Usuario navega a `/my-courses/:id/edit`
11. Usuario revisa y edita contenido
12. Usuario hace click en "Publicar"
13. Backend cambia estado a `published`
14. Curso aparece en catálogo público

## Escalado de Roles

### Roles Futuros (Opcionales)

- **Instructor**: Puede crear cursos pero no eliminar cursos de otros
- **Moderador**: Puede aprobar/rechazar cursos generados pero no crear
- **Super Admin**: Todo acceso + gestión de usuarios
- **Enterprise Admin**: Gestión de cursos para una organización específica

### Permisos Finales por Rol

| Permiso | Estudiante | Instructor | Moderador | Super Admin |
|---------|------------|------------|-----------|-------------|
| Ver cursos | ✅ | ✅ | ✅ | ✅ |
| Completar cursos | ✅ | ✅ | ✅ | ✅ |
| Crear cursos | ❌ | ✅ | ❌ | ✅ |
| Editar cursos propios | ❌ (Fase 2) | ✅ | ❌ | ✅ |
| Editar cursos otros | ❌ | ❌ | ❌ | ✅ |
| Eliminar cursos | ❌ | ❌ | ❌ | ✅ |
| Aprobar generados | ❌ | ❌ | ✅ | ✅ |
| Gestionar usuarios | ❌ | ❌ | ❌ | ✅ |
| Ver stats globales | ❌ | ❌ | ✅ | ✅ |
