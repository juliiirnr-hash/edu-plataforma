# 04. Modelo de Datos

## Entidades Principales

### MVP (Fase 1 - Client-side)

En MVP, el modelo de datos es **declarativo en JSON** - no hay base de datos relacional. Todo el contenido vive en archivos JSON que el frontend consume directamente.

#### Curso (JSON Schema)

```typescript
// content/bd1-mysql.json
{
  "id": "bd1-mysql",
  "title": "Bases de Datos 1 - MySQL",
  "description": "Introducción a bases de datos relacionales con MySQL",
  "language": "es",
  "difficulty": "beginner",
  "estimatedHours": 40,
  "author": "Equipo Educativo",
  "units": [
    {
      "id": "unit-1",
      "title": "Introducción a Bases de Datos",
      "type": "teorico-quiz",
      "order": 1,
      "content": {
        "markdown": "# Introducción...",
        "quiz": [
          {
            "id": "q1",
            "question": "¿Qué es una base de datos?",
            "options": [
              { "id": "a", "text": "Una colección organizada de datos", "correct": true },
              { "id": "b", "text": "Un archivo de texto", "correct": false }
            ],
            "explanation": "Una base de datos es..."
          }
        ]
      }
    },
    {
      "id": "unit-2",
      "title": "SELECT Básico",
      "type": "laboratorio",
      "order": 2,
      "content": {
        "markdown": "# SELECT Básico...",
        "dataset": {
          "schema": "CREATE TABLE ...",
          "data": "INSERT INTO ..."
        },
        "testSuite": [
          {
            "id": "test-1",
            "description": "Seleccionar todos los usuarios",
            "query": "SELECT * FROM users",
            "expected": [
              { "id": 1, "name": "Juan" },
              { "id": 2, "name": "Maria" }
            ]
          }
        ]
      }
    }
  ],
  "exams": {
    "partial": [
      {
        "block": 1,
        "units": ["unit-1", "unit-2", "unit-3", "unit-4"],
        "questions": [
          {
            "id": "p1-q1",
            "type": "quiz",
            "question": "...",
            "options": [...],
            "correct": "a"
          },
          {
            "id": "p1-q2",
            "type": "laboratorio",
            "dataset": {...},
            "query": "...",
            "expected": [...]
          }
        ],
        "passingScore": 70
      }
    ],
    "final": {
      "questions": [...],
      "passingScore": 70
    }
  }
}
```

#### Registro Maestro (courses.json)

```typescript
// courses.json
{
  "version": "1.0",
  "courses": [
    {
      "id": "bd1-mysql",
      "file": "content/bd1-mysql.json",
      "title": "Bases de Datos 1 - MySQL",
      "category": "Bases de Datos",
      "level": "beginner",
      "publishedAt": "2026-10-06"
    },
    {
      "id": "bd2-postgres-nosql",
      "file": "content/bd2-postgres-nosql.json",
      "title": "Bases de Datos 2 - PostgreSQL + NoSQL",
      "category": "Bases de Datos",
      "level": "intermediate",
      "publishedAt": "2026-10-06"
    }
  ]
}
```

#### Progreso de Usuario (localStorage)

```typescript
// localStorage key: "edu_platform_progress"
{
  "userId": "local-user", // ID local en MVP
  "courses": {
    "bd1-mysql": {
      "startedAt": "2026-10-06T10:00:00Z",
      "completedUnits": ["unit-1", "unit-2"],
      "currentUnit": "unit-3",
      "exams": {
        "partial-1": {
          "attemptedAt": "2026-10-06T12:00:00Z",
          "score": 85,
          "passed": true
        }
      },
      "finalExam": {
        "attemptedAt": null,
        "score": null,
        "passed": false
      },
      "completedAt": null
    }
  }
}
```

### Fase 2 - Base de Datos Relacional (PostgreSQL)

En Fase 2, se introduce PostgreSQL para persistir:
- Usuarios autenticados
- Cursos generados por IA
- Progreso multi-dispositivo
- Metadatos de cursos

#### Esquema ERD

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   users     │       │   courses   │       │  units      │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ id (PK)     │◄──────│ id (PK)     │
│ email       │       │ title       │       │ course_id   │
│ password    │       │ description │       │ title       │
│ role        │       │ author_id   │       │ type        │
│ createdAt   │       │ status      │       │ order       │
│ updatedAt   │       │ createdAt   │       │ content     │
└─────────────┘       │ updatedAt   │       └─────────────┘
                      └─────────────┘
                              │
                              │
                              ▼
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│  progress   │       │   exams     │       │ quiz_items  │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)     │       │ id (PK)     │
│ user_id     │       │ course_id   │       │ unit_id     │
│ course_id   │       │ type        │       │ question    │
│ currentUnit │       │ questions   │       │ options     │
│ completedAt │       │ passingScore│       │ correct     │
│ createdAt   │       └─────────────┘       └─────────────┘
└─────────────┘
                              │
                              ▼
┌─────────────┐       ┌─────────────┐
│  uploads    │       │  generated_ │
├─────────────┤       │  courses_   │
│ id (PK)     │       │  progress   │
│ user_id     │       ├─────────────┤
│ filename    │       │ id (PK)     │
│ path        │       │ user_id     │
│ status      │       │ unit_id     │
│ createdAt   │       │ completedAt │
└─────────────┘       │ score       │
                      └─────────────┘
```

#### Tablas Detalladas

**users**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'student', -- 'student', 'author', 'admin'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

**courses**
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  author_id UUID REFERENCES users(id),
  status VARCHAR(50) DEFAULT 'draft', -- 'draft', 'published', 'archived'
  source VARCHAR(50), -- 'manual', 'generated'
  language VARCHAR(10) DEFAULT 'es',
  difficulty VARCHAR(50),
  estimated_hours INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_courses_author ON courses(author_id);
CREATE INDEX idx_courses_status ON courses(status);
```

**units**
```sql
CREATE TABLE units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'teorico-quiz', 'laboratorio'
  "order" INTEGER NOT NULL,
  content JSONB NOT NULL, -- { markdown, quiz, dataset, testSuite }
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(course_id, "order")
);

CREATE INDEX idx_units_course ON units(course_id);
```

**exams**
```sql
CREATE TABLE exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL, -- 'partial', 'final'
  block INTEGER, -- 1, 2, 3... para parciales
  questions JSONB NOT NULL,
  passing_score INTEGER DEFAULT 70,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exams_course ON exams(course_id);
```

**progress**
```sql
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  current_unit_id UUID REFERENCES units(id),
  completed_units UUID[] DEFAULT '{}',
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, course_id)
);

CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_progress_course ON progress(course_id);
```

**exam_attempts**
```sql
CREATE TABLE exam_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  exam_id UUID REFERENCES exams(id),
  score INTEGER NOT NULL,
  passed BOOLEAN NOT NULL,
  attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exam_attempts_user ON exam_attempts(user_id);
CREATE INDEX idx_exam_attempts_exam ON exam_attempts(exam_id);
```

**uploads**
```sql
CREATE TABLE uploads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255) NOT NULL,
  path VARCHAR(500) NOT NULL, -- S3 key o local path
  size BIGINT,
  mime_type VARCHAR(100),
  status VARCHAR(50) DEFAULT 'uploaded', -- 'uploaded', 'processing', 'completed', 'failed'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_uploads_user ON uploads(user_id);
CREATE INDEX idx_uploads_status ON uploads(status);
```

**generated_courses**
```sql
CREATE TABLE generated_courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  upload_id UUID REFERENCES uploads(id),
  course_id UUID REFERENCES courses(id), -- NULL hasta publicar
  status VARCHAR(50) DEFAULT 'processing', -- 'processing', 'ready', 'published'
  generation_metadata JSONB, -- { llm: "gpt-4", tokens: 15000, time: 45s }
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_generated_user ON generated_courses(user_id);
CREATE INDEX idx_generated_upload ON generated_courses(upload_id);
```

## Relaciones

### Relaciones MVP (JSON)

- `courses.json` → archivos JSON individuales (via `file` field)
- `localStorage` → courses (via `courseId`)

### Relaciones Fase 2 (PostgreSQL)

- `users` (1) ←→ (N) `courses` (author)
- `courses` (1) ←→ (N) `units`
- `courses` (1) ←→ (N) `exams`
- `users` (1) ←→ (N) `progress`
- `progress` (1) ←→ (1) `courses`
- `progress` (1) ←→ (1) `units` (current_unit_id)
- `users` (1) ←→ (N) `exam_attempts`
- `exam_attempts` (1) ←→ (1) `exams`
- `users` (1) ←→ (N) `uploads`
- `uploads` (1) ←→ (1) `generated_courses`
- `generated_courses` (1) ←→ (1) `courses`

## Seed Data

### Seed Inicial (MVP)

```json
// content/bd1-mysql.json
{
  "id": "bd1-mysql",
  "title": "Bases de Datos 1 - MySQL",
  "units": [...],
  "exams": {...}
}

// content/bd2-postgres-nosql.json
{
  "id": "bd2-postgres-nosql",
  "title": "Bases de Datos 2 - PostgreSQL + NoSQL",
  "units": [...],
  "exams": {...}
}

// courses.json
{
  "version": "1.0",
  "courses": [
    {
      "id": "bd1-mysql",
      "file": "content/bd1-mysql.json",
      "title": "Bases de Datos 1 - MySQL",
      "category": "Bases de Datos",
      "level": "beginner",
      "publishedAt": "2026-10-06"
    },
    {
      "id": "bd2-postgres-nosql",
      "file": "content/bd2-postgres-nosql.json",
      "title": "Bases de Datos 2 - PostgreSQL + NoSQL",
      "category": "Bases de Datos",
      "level": "intermediate",
      "publishedAt": "2026-10-06"
    }
  ]
}
```

### Seed Inicial (Fase 2 - PostgreSQL)

```sql
-- Insertar admin user
INSERT INTO users (email, password_hash, role)
VALUES ('admin@eduplatform.com', '$2b$10$...', 'admin');

-- Insertar cursos iniciales (importados desde JSON)
INSERT INTO courses (id, title, description, status, source, language, difficulty)
VALUES
  ('uuid-1', 'Bases de Datos 1 - MySQL', 'Introducción a bases de datos...', 'published', 'manual', 'es', 'beginner'),
  ('uuid-2', 'Bases de Datos 2 - PostgreSQL + NoSQL', 'Avanzado...', 'published', 'manual', 'es', 'intermediate');
```

## Validación de Esquemas

### Zod Schemas (TypeScript)

```typescript
import { z } from 'zod';

// Course Schema
const CourseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  language: z.string().default('es'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedHours: z.number().min(1).optional(),
  author: z.string().optional(),
  units: z.array(UnitSchema).min(1),
  exams: ExamSchema
});

// Unit Schema
const UnitSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: z.enum(['teorico-quiz', 'laboratorio']),
  order: z.number().int().positive(),
  content: z.discriminatedUnion('type', [
    z.object({
      type: z.literal('teorico-quiz'),
      markdown: z.string(),
      quiz: z.array(QuizItemSchema)
    }),
    z.object({
      type: z.literal('laboratorio'),
      markdown: z.string(),
      dataset: DatasetSchema,
      testSuite: z.array(TestItemSchema)
    })
  ])
});

// Quiz Item Schema
const QuizItemSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(z.object({
    id: z.string().min(1),
    text: z.string().min(1),
    correct: z.boolean()
  })).min(2),
  explanation: z.string().optional()
});

// Dataset Schema
const DatasetSchema = z.object({
  schema: z.string(), // SQL CREATE statements
  data: z.string()    // SQL INSERT statements
});

// Test Item Schema
const TestItemSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(1),
  query: z.string(), // Optional: expected query
  expected: z.array(z.record(z.any())) // Expected result rows
});

// Exam Schema
const ExamSchema = z.object({
  partial: z.array(ExamBlockSchema),
  final: ExamBlockSchema
});

const ExamBlockSchema = z.object({
  questions: z.array(z.discriminatedUnion('type', [
    QuizItemSchema,
    z.object({
      type: z.literal('laboratorio'),
      dataset: DatasetSchema,
      query: z.string(),
      expected: z.array(z.record(z.any()))
    })
  ])),
  passingScore: z.number().min(0).max(100).default(70)
});

// Progress Schema (localStorage)
const ProgressSchema = z.object({
  userId: z.string(),
  courses: z.record(z.object({
    startedAt: z.string().datetime().optional(),
    completedUnits: z.array(z.string()),
    currentUnit: z.string().optional(),
    exams: z.record(z.object({
      attemptedAt: z.string().datetime().optional(),
      score: z.number().min(0).max(100).optional(),
      passed: z.boolean()
    })),
    finalExam: z.object({
      attemptedAt: z.string().datetime().nullable(),
      score: z.number().nullable(),
      passed: z.boolean()
    }),
    completedAt: z.string().datetime().nullable()
  }))
});
```

## Migraciones

### MVP → Fase 2

1. **Exportar localStorage a PostgreSQL**:
   - Script que lee localStorage de usuarios
   - Crea registros en `users`, `progress`, `exam_attempts`
   - Mapea `userId` local a UUID real

2. **Importar cursos JSON a PostgreSQL**:
   - Script que lee archivos JSON
   - Crea registros en `courses`, `units`, `exams`
   - Mantiene `source: 'manual'`

3. **Validar integridad**:
   - Verificar que todo progreso tenga usuario válido
   - Verificar que todos cursos tengan unidades
   - Verificar que exámenes tengan preguntas válidas
