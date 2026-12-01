# 02. Descripción General

## Stack Tecnológico

### Frontend

- **Framework**: Vite + React 18+
- **Lenguaje**: TypeScript (strict mode)
- **Validación de esquemas**: Zod
- **Editor de código**: Monaco Editor (vscode monaco-editor)
- **Estilos**: CSS Modules o Tailwind CSS (por definir - preference?)
- **Estado**: React Context API o Zustand (por definir - preference?)
- **Routing**: React Router v6
- **Persistencia**: localStorage (try/catch wrapper)
- **Build**: Vite build system

### Backend (Arquitectura completa desde el inicio)

- **Runtime**: Node.js 18+
- **Framework**: Express.js (o FastAPI/Python - por definir - preference?)
- **Lenguaje**: TypeScript (si Express) o Python (si FastAPI)
- **Validación**: Zod (TypeScript) o Pydantic (Python)
- **Base de datos**: PostgreSQL (para Fase 2 - almacenar cursos generados, usuarios, progreso)
- **ORM**: Prisma (TypeScript) o SQLAlchemy (Python)
- **Documentación API**: Swagger/OpenAPI
- **Autenticación**: JWT (Fase 2 - opcional, no requerido en MVP)

### Fase 2 - Generación de Cursos

- **LLM API**: OpenAI GPT-4 o Anthropic Claude (por definir - preference?)
- **Procesamiento de documentos**:
  - PDF: pdf-parse o pdf.js
  - DOCX: mammoth (Node) o python-docx (Python)
  - TXT: nativo
  - Imágenes (OCR): Tesseract.js (opcional)
- **Storage**: AWS S3, Cloud Storage, o local filesystem
- **Queue de tareas**: BullMQ (Node) o Celery (Python) para procesamiento asíncrono

## Arquitectura General

### Arquitectura de Alto Nivel

```
┌─────────────────────────────────────────────────────────────┐
│                        Usuario                              │
│                    (Navegador Web)                          │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Vite)                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  React UI    │  │  React Router│  │  Monaco Editor│     │
│  │  (3 columns) │  │              │  │              │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  State Mgmt  │  │  localStorage│  │  Zod Schema  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────────┬────────────────────────────────────┘
                         │ REST API
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                     Backend API                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Express/FastAPI│  │  Auth/JWT   │  │  ORM (Prisma)│     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  Validation  │  │  API Routes  │  │  PostgreSQL  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└────────────────────────┬────────────────────────────────────┘
                         │ (Fase 2)
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Servicios Externos                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │  LLM API     │  │  Storage S3  │  │  Queue       │     │
│  │  (GPT-4/Claude)│  │              │  │  (BullMQ)    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Arquitectura Frontend

**Componentes principales:**
- `AppLayout`: Layout de 3 columnas (sidebar | content | editor)
- `Sidebar`: Lista de unidades con indicador de progreso
- `TheoryPanel`: Panel central con Markdown renderizado
- `EditorPanel`: Panel derecho con Monaco Editor + Test Suite
- `QuizComponent`: Quizzes de opción múltiple con feedback
- `ExamComponent`: Exámenes parciales y finales
- `ProgressTracker`: Gestión de progreso en localStorage

**Flujo de datos:**
1. Usuario selecciona unidad → `TheoryPanel` carga contenido de JSON
2. Si es `teorico-quiz` → renderiza `QuizComponent`
3. Si es `laboratorio` → renderiza `EditorPanel` con Monaco
4. Usuario completa ejercicio → validación local (frontend) o llamada a API (Fase 2)
5. Progreso se guarda en localStorage

### Arquitectura Backend

**API Routes (MVP - Fase 1):**
- `GET /api/courses` - Listar cursos disponibles
- `GET /api/courses/:id` - Obtener contenido de un curso
- `GET /api/courses/:id/units` - Listar unidades de un curso
- `GET /api/courses/:id/units/:unitId` - Obtener contenido de una unidad
- `POST /api/validate` - Validar solución de laboratorio (Fase 2 - opcional en MVP)

**API Routes (Fase 2):**
- `POST /api/upload` - Upload de material (PDF, DOCX, etc.)
- `POST /api/generate-course` - Generar curso desde material
- `GET /api/generated-courses` - Listar cursos generados por usuario
- `PUT /api/generated-courses/:id` - Editar curso generado
- `POST /api/publish-course` - Publicar curso generado

### Flujo de Generación de Cursos (Fase 2)

```
Usuario sube material
    ↓
Backend recibe archivo (multipart/form-data)
    ↓
Guarda en Storage (S3/local)
    ↓
Parser extrae texto (PDF/DOCX/TXT)
    ↓
LLM procesa texto y genera:
    - Estructura de unidades
    - Explicaciones teóricas
    - Quizzes
    - Laboratorios con test suites
    - Exámenes
    ↓
Si material incompleto → LLM enriquece
    ↓
Guarda curso generado en DB (PostgreSQL)
    ↓
Usuario revisa y edita
    ↓
Usuario publica curso
    ↓
Curso aparece en catálogo público
```

## Integraciones Externas

### Integraciones Actuales (MVP)

- **Monaco Editor**: Editor de código embebido (CDN o npm package)
- **React Router**: Routing client-side
- **Zod**: Validación de esquemas JSON
- **localStorage**: Persistencia de progreso (nativo del navegador)

### Integraciones Futuras (Fase 2)

- **LLM API**: OpenAI GPT-4 o Anthropic Claude
- **Document Parsers**: pdf-parse, mammoth, python-docx
- **Storage**: AWS S3, Google Cloud Storage, o local
- **PostgreSQL**: Base de datos para cursos generados
- **Queue System**: BullMQ o Celery para procesamiento asíncrono

## Patrones de Diseño

### Frontend

- **Component-based architecture**: Componentes React reutilizables
- **Separation of concerns**: UI lógica separada de lógica de negocio
- **Type safety**: TypeScript strict mode con Zod para validación runtime
- **State management**: Context API o Zustand (por definir)
- **Error boundaries**: Capturar errores de React sin romper la app

### Backend

- **RESTful API**: Endpoints REST con verbos HTTP apropiados
- **Validation layer**: Zod/Pydantic en cada endpoint
- **ORM layer**: Prisma/SQLAlchemy para abstracción de DB
- **Service layer**: Lógica de negocio separada de controladores
- **Repository pattern**: Acceso a datos encapsulado

## Seguridad

### Frontend

- **Sanitización de Markdown**: Evitar XSS en contenido de teoría
- **Validación de input**: Zod para todo input de usuario
- **CSP headers**: Content Security Policy en Vite config

### Backend

- **Rate limiting**: Prevenir abuso de API
- **Input validation**: Zod/Pydantic en todos los endpoints
- **SQL injection prevention**: ORM (Prisma/SQLAlchemy) parametriza queries
- **File upload limits**: Límite de tamaño de archivos subidos
- **Virus scanning**: Opcional para archivos subidos (Fase 2)

## Variables de Entorno

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api
VITE_MONACO_LOADER_FROM=node_modules
```

### Backend (.env)

```env
DATABASE_URL=postgresql://user:password@localhost:5432/edu_platform
PORT=3000
NODE_ENV=development

# Fase 2
OPENAI_API_KEY=sk-...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=edu-platform-uploads
```

## Decisiones Pendientes

- **Estilos**: CSS Modules vs Tailwind CSS?
- **State management**: React Context API vs Zustand vs Redux?
- **Backend framework**: Express (Node) vs FastAPI (Python)?
- **LLM provider**: OpenAI GPT-4 vs Anthropic Claude vs modelo local?
- **Storage**: AWS S3 vs Google Cloud Storage vs local filesystem?
