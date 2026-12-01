# 08. Arquitectura Propuesta

## Patrones de Diseño

### Frontend

#### Component-Based Architecture
**Descripción:** La UI se compone de componentes React reutilizables y modulares.

**Implementación:**
- Cada componente tiene su propio archivo
- Componentes presentacionales (UI) separados de lógica de negocio
- Custom hooks para lógica reutilizable (ej. `useProgress`, `useCourse`)
- Props tipadas con TypeScript

**Ejemplo:**
```typescript
// components/TheoryPanel.tsx
interface TheoryPanelProps {
  content: string; // Markdown
  onAdvance: () => void;
}

export function TheoryPanel({ content, onAdvance }: TheoryPanelProps) {
  return (
    <div className="theory-panel">
      <MarkdownRenderer content={content} />
      <button onClick={onAdvance}>Siguiente</button>
    </div>
  );
}
```

#### Separation of Concerns
**Descripción:** Lógica de UI separada de lógica de negocio y acceso a datos.

**Implementación:**
- **View Layer:** Componentes React (presentacionales)
- **Business Logic Layer:** Custom hooks y servicios
- **Data Layer:** Servicios de API y localStorage

**Ejemplo:**
```typescript
// hooks/useCourse.ts
export function useCourse(courseId: string) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    courseService.getCourse(courseId).then(setCourse).finally(() => setLoading(false));
  }, [courseId]);

  return { course, loading };
}

// services/courseService.ts
export const courseService = {
  async getCourse(id: string): Promise<Course> {
    const response = await fetch(`/api/courses/${id}`);
    return CourseSchema.parse(await response.json());
  }
};
```

#### Type Safety with Zod
**Descripción:** Validación runtime de datos con Zod para asegurar type safety.

**Implementación:**
- Todos los esquemas de datos definidos con Zod
- Validación en boundary de API (fetch responses)
- Validación de localStorage al cargar
- Tipos TypeScript derivados de Zod schemas

**Ejemplo:**
```typescript
import { z } from 'zod';

const CourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  units: z.array(UnitSchema)
});

type Course = z.infer<typeof CourseSchema>;

function loadCourse(data: unknown): Course {
  return CourseSchema.parse(data); // Lanza error si invalid
}
```

### Backend

#### RESTful API
**Descripción:** API REST con verbos HTTP apropiados y recursos bien definidos.

**Implementación:**
- `GET /api/courses` - Listar cursos
- `GET /api/courses/:id` - Obtener curso
- `POST /api/courses` - Crear curso
- `PUT /api/courses/:id` - Actualizar curso
- `DELETE /api/courses/:id` - Eliminar curso

**Ejemplo:**
```typescript
// Express
app.get('/api/courses/:id', async (req, res) => {
  const course = await prisma.course.findUnique({
    where: { id: req.params.id }
  });
  res.json(course);
});
```

#### Repository Pattern
**Descripción:** Abstracción del acceso a datos detrás de una interfaz.

**Implementación:**
- Repository para cada entidad (CourseRepository, UserRepository)
- Métodos CRUD estándar
- Facilita testing y cambio de ORM

**Ejemplo:**
```typescript
// repositories/CourseRepository.ts
export class CourseRepository {
  async findById(id: string): Promise<Course | null> {
    return prisma.course.findUnique({ where: { id } });
  }

  async findAll(): Promise<Course[]> {
    return prisma.course.findMany();
  }

  async create(data: CreateCourseDTO): Promise<Course> {
    return prisma.course.create({ data });
  }
}
```

#### Service Layer
**Descripción:** Lógica de negocio encapsulada en servicios.

**Implementación:**
- Servicios orquestan operaciones complejas
- Llaman a repositories y otros servicios
- Validan reglas de negocio

**Ejemplo:**
```typescript
// services/CourseService.ts
export class CourseService {
  constructor(
    private courseRepo: CourseRepository,
    private progressRepo: ProgressRepository
  ) {}

  async completeUnit(userId: string, courseId: string, unitId: string) {
    // Regla de negocio: no se puede completar unidad sin completar anterior
    const progress = await this.progressRepo.findByUserAndCourse(userId, courseId);
    if (!this.canCompleteUnit(progress, unitId)) {
      throw new Error('Cannot complete unit: previous unit not completed');
    }

    await this.progressRepo.addCompletedUnit(userId, courseId, unitId);
  }
}
```

## Estructura de Directorios

### Frontend (Vite + React)

```
edu-platform/frontend/
├── public/                 # Assets estáticos
│   └── favicon.ico
├── src/
│   ├── components/         # Componentes React
│   │   ├── layout/        # Layout components
│   │   │   ├── AppLayout.tsx        # Layout de 3 columnas
│   │   │   ├── Sidebar.tsx          # Sidebar de unidades
│   │   │   ├── TheoryPanel.tsx      # Panel central
│   │   │   └── EditorPanel.tsx      # Panel derecho
│   │   ├── course/        # Componentes específicos de curso
│   │   │   ├── CourseCard.tsx
│   │   │   ├── CourseDetail.tsx
│   │   │   └── UnitView.tsx
│   │   ├── quiz/          # Componentes de quiz
│   │   │   └── QuizComponent.tsx
│   │   ├── exam/          # Componentes de examen
│   │   │   └── ExamComponent.tsx
│   │   └── common/        # Componentes reutilizables
│   │       ├── Button.tsx
│   │       ├── Modal.tsx
│   │       └── ProgressIndicator.tsx
│   ├── hooks/             # Custom hooks
│   │   ├── useCourse.ts
│   │   ├── useProgress.ts
│   │   └── useLocalStorage.ts
│   ├── services/          # Servicios de API
│   │   ├── courseService.ts
│   │   ├── progressService.ts
│   │   └── apiClient.ts
│   ├── schemas/           # Zod schemas
│   │   ├── course.schema.ts
│   │   ├── unit.schema.ts
│   │   └── progress.schema.ts
│   ├── types/             # TypeScript types
│   │   ├── course.ts
│   │   ├── unit.ts
│   │   └── progress.ts
│   ├── utils/             # Utilidades
│   │   ├── storage.ts     # localStorage wrapper
│   │   └── validation.ts
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── vite-env.d.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

### Backend (Express + TypeScript)

```
edu-platform/backend/
├── src/
│   ├── controllers/       # Express controllers
│   │   ├── courseController.ts
│   │   ├── progressController.ts
│   │   └── uploadController.ts
│   ├── services/          # Business logic
│   │   ├── CourseService.ts
│   │   ├── ProgressService.ts
│   │   └── GenerationService.ts   # Fase 2
│   ├── repositories/      # Data access
│   │   ├── CourseRepository.ts
│   │   ├── UserRepository.ts
│   │   └── ProgressRepository.ts
│   ├── models/            # Prisma models (generated)
│   │   └── index.ts
│   ├── schemas/           # Zod schemas
│   │   ├── course.schema.ts
│   │   └── progress.schema.ts
│   ├── middleware/        # Express middleware
│   │   ├── auth.ts        # JWT validation (Fase 2)
│   │   ├── validation.ts # Zod validation
│   │   └── errorHandler.ts
│   ├── routes/            # API routes
│   │   ├── courses.ts
│   │   ├── progress.ts
│   │   └── upload.ts
│   ├── utils/             # Utilidades
│   │   ├── llm.ts         # LLM client (Fase 2)
│   │   └── parser.ts      # Document parser (Fase 2)
│   ├── app.ts             # Express app
│   └── server.ts          # Entry point
├── prisma/
│   ├── schema.prisma      # Prisma schema
│   └── migrations/        # Database migrations
├── package.json
├── tsconfig.json
└── .env                   # Environment variables
```

### Contenido (JSON)

```
edu-platform/content/
├── courses.json           # Registro maestro
├── bd1-mysql.json         # Curso Bases de Datos 1
└── bd2-postgres-nosql.json # Curso Bases de Datos 2
```

## Seguridad

### Frontend Security

#### Sanitización de Markdown
**Descripción:** Evitar XSS en contenido de teoría renderizado desde Markdown.

**Implementación:**
- Usar biblioteca segura como `react-markdown` con configuración segura
- Deshabilitar HTML arbitrario en Markdown
- Sanitizar con `DOMPurify` si es necesario

**Ejemplo:**
```typescript
import ReactMarkdown from 'react-markdown';

<ReactMarkdown
  components={{
    // Custom components para elementos seguros
    code: ({ inline, className, children }) => {
      // Solo permitir código, no HTML
      return <code className={className}>{children}</code>;
    }
  }}
>
  {markdownContent}
</ReactMarkdown>
```

#### Content Security Policy (CSP)
**Descripción:** Headers CSP para prevenir injection attacks.

**Implementación:**
- Configurar CSP en Vite config
- Fuentes de script/style permitidas solo de dominios confiables

**Ejemplo:**
```typescript
// vite.config.ts
export default defineConfig({
  server: {
    headers: {
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'"
    }
  }
});
```

### Backend Security

#### Input Validation
**Descripción:** Validar todo input con Zod antes de procesar.

**Implementación:**
- Middleware de validación en cada endpoint
- Esquemas Zod para todos los DTOs

**Ejemplo:**
```typescript
// middleware/validation.ts
export function validate(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ errors: result.error.errors });
    }
    req.body = result.data;
    next();
  };
}

// Uso
app.post('/api/courses', validate(CreateCourseSchema), courseController.create);
```

#### SQL Injection Prevention
**Descripción:** Prevenir SQL injection usando ORM parametrizado.

**Implementación:**
- Usar Prisma ORM (parametriza queries automáticamente)
- Nunca concatenar strings para queries SQL

**Ejemplo:**
```typescript
// ✅ Seguro (Prisma)
await prisma.course.findMany({
  where: { authorId: userId }
});

// ❌ Inseguro (nunca hacer esto)
await prisma.$queryRaw(`SELECT * FROM courses WHERE author_id = '${userId}'`);
```

#### Rate Limiting
**Descripción:** Prevenir abuso de API con rate limiting.

**Implementación:**
- Usar `express-rate-limit`
- Límites por endpoint (ej. 100 req/min por IP)

**Ejemplo:**
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 100 // 100 requests por ventana
});

app.use('/api/', limiter);
```

#### File Upload Validation
**Descripción:** Validar archivos subidos para prevenir maliciosos.

**Implementación:**
- Validar mime type
- Validar tamaño máximo
- Escanear con antivirus (opcional, Fase 2)

**Ejemplo:**
```typescript
function validateUpload(file: Express.Multer.File) {
  const allowedMimes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!allowedMimes.includes(file.mimetype)) {
    throw new Error('Invalid file type');
  }

  if (file.size > maxSize) {
    throw new Error('File too large');
  }
}
```

## Performance

### Frontend Performance

#### Code Splitting
**Descripción:** Dividir código en chunks para cargar solo lo necesario.

**Implementación:**
- React.lazy para carga diferida de componentes
- React.Suspense para loading states

**Ejemplo:**
```typescript
const CourseDetail = React.lazy(() => import('./components/course/CourseDetail'));

function App() {
  return (
    <React.Suspense fallback={<Loading />}>
      <CourseDetail />
    </React.Suspense>
  );
}
```

#### Memoization
**Descripción:** Evitar re-renders innecesarios con React.memo y useMemo.

**Implementación:**
- Memoizar componentes pesados
- Memoizar cálculos costosos

**Ejemplo:**
```typescript
const ExpensiveComponent = React.memo(({ data }) => {
  const processed = useMemo(() => expensiveCalculation(data), [data]);
  return <div>{processed}</div>;
});
```

### Backend Performance

#### Database Indexing
**Descripción:** Índices en columnas frecuentemente consultadas.

**Implementación:**
- Índices en foreign keys
- Índices en columnas de filtro

**Ejemplo:**
```sql
CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_courses_status ON courses(status);
```

#### Caching
**Descripción:** Cachear respuestas frecuentes.

**Implementación:**
- Redis para cachear cursos populares
- CDN para assets estáticos

**Ejemplo:**
```typescript
async function getCourse(id: string) {
  const cached = await redis.get(`course:${id}`);
  if (cached) return JSON.parse(cached);

  const course = await courseRepo.findById(id);
  await redis.setex(`course:${id}`, 3600, JSON.stringify(course));
  return course;
}
```

## Observabilidad

### Logging
**Descripción:** Logging estructurado para debugging y monitoreo.

**Implementación:**
- Winston o pino para logging
- Niveles: error, warn, info, debug
- Logs en JSON para fácil parsing

**Ejemplo:**
```typescript
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info'
});

logger.info({ userId, courseId }, 'User started course');
logger.error({ error }, 'Failed to save progress');
```

### Error Tracking
**Descripción:** Rastrear errores en producción.

**Implementación:**
- Sentry para error tracking
- Capturar errores de React y Express

**Ejemplo:**
```typescript
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.SENTRY_DSN
});

// React Error Boundary
<ErrorBoundary fallback={<ErrorFallback />}>
  <App />
</ErrorBoundary>
```

## Variables de Entorno

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api
VITE_MONACO_LOADER_FROM=node_modules
VITE_SENTRY_DSN=...
```

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/edu_platform

# Server
PORT=3000
NODE_ENV=development

# JWT (Fase 2)
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d

# LLM (Fase 2)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=...

# Storage (Fase 2)
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=edu-platform-uploads
AWS_REGION=us-east-1

# Redis (Fase 2)
REDIS_URL=redis://localhost:6379

# Sentry
SENTRY_DSN=...
```

## Decisiones de Arquitectura Pendientes

- **Estilos:** CSS Modules vs Tailwind CSS?
- **State management:** React Context API vs Zustand?
- **Backend framework:** Express (Node) vs FastAPI (Python)?
- **LLM provider:** OpenAI GPT-4 vs Anthropic Claude vs modelo local?
- **Storage:** AWS S3 vs Google Cloud Storage vs local filesystem?
- **Caching:** Redis vs memoria?
