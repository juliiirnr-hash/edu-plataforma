# 05. Reglas de Negocio

## Reglas por Dominio

### Dominio: Progreso del Estudiante

#### RN-01: Linealidad del Progreso
**Descripción:** Un estudiante no puede avanzar a unidades posteriores sin completar la unidad actual.

**Lógica:**
- Cada unidad tiene un estado: `not_started`, `in_progress`, `completed`
- Si `unit.status !== 'completed'`, el botón de la siguiente unidad está deshabilitado
- Excepción: Exámenes parciales bloquean el avance hasta aprobar

**Validación:**
```typescript
function canAccessUnit(currentUnitId: string, targetUnitId: string, progress: Progress): boolean {
  const currentUnitIndex = course.units.findIndex(u => u.id === currentUnitId);
  const targetUnitIndex = course.units.findIndex(u => u.id === targetUnitId);

  if (targetUnitIndex <= currentUnitIndex) return true; // Puede volver atrás
  if (targetUnitIndex === currentUnitIndex + 1) {
    return progress.completedUnits.includes(currentUnitId);
  }
  return false;
}
```

#### RN-02: Bloqueo por Examen Parcial
**Descripción:** Al completar cada bloque de 4 unidades, el avance se bloquea hasta aprobar el examen parcial correspondiente.

**Lógica:**
- Cada curso define bloques de 4 unidades (configurable)
- Al completar la unidad 4, 8, 12, etc., el sistema verifica:
  - Si `exams.partial-{block}.passed === true` → desbloquea siguientes unidades
  - Si `exams.partial-{block}.passed === false` → muestra modal "Rinde examen parcial"

**Validación:**
```typescript
function isBlockedByPartialExam(unitIndex: number, progress: CourseProgress): boolean {
  const blockNumber = Math.floor(unitIndex / 4) + 1;
  const isExamUnit = unitIndex % 4 === 3; // Última unidad del bloque

  if (!isExamUnit) return false;

  const examKey = `partial-${blockNumber}`;
  const examAttempt = progress.exams[examKey];

  return !examAttempt || !examAttempt.passed;
}
```

#### RN-03: Aprobación de Examen
**Descripción:** Un examen se aprueba si el puntaje es ≥ 70%.

**Lógica:**
- Examen parcial y final tienen `passingScore: 70` (configurable por curso)
- Sistema calcula: `(correctAnswers / totalQuestions) * 100`
- Si `score >= passingScore` → `passed = true`
- Si `score < passingScore` → `passed = false`

**Validación:**
```typescript
function calculateExamScore(attempt: ExamAttempt, exam: Exam): number {
  const correctCount = attempt.answers.filter((a, i) =>
    a === exam.questions[i].correct
  ).length;
  return (correctCount / exam.questions.length) * 100;
}

function isExamPassed(score: number, exam: Exam): boolean {
  return score >= exam.passingScore;
}
```

#### RN-04: Reintentos de Examen
**Descripción:** Un estudiante puede reintentar un examen ilimitadamente hasta aprobar.

**Lógica:**
- No hay límite de intentos en MVP
- Cada intento se registra en `exam_attempts` (Fase 2) o `localStorage` (MVP)
- El mejor puntaje se mantiene (o el último, según decisión)
- **Fase 2**: Podría agregarse cooldown (ej. 1 hora entre intentos)

**Validación:**
```typescript
function canRetakeExam(lastAttemptAt: Date | null): boolean {
  if (!lastAttemptAt) return true; // Primer intento
  // MVP: sin restricción
  // Fase 2: return Date.now() - lastAttemptAt.getTime() > 3600000; // 1 hora
  return true;
}
```

#### RN-05: Persistencia de Progreso
**Descripción:** Todo el progreso se guarda en localStorage con manejo de errores (try/catch).

**Lógica:**
- Cada acción que modifica progreso debe estar envuelta en try/catch
- Si localStorage falla (ej. cuota llena, modo privado), mostrar mensaje al usuario
- Clave estructurada: `edu_platform_progress`

**Validación:**
```typescript
function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem('edu_platform_progress', JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
    alert('No se pudo guardar el progreso. Es posible que tu navegador esté en modo privado o tenga el almacenamiento lleno.');
  }
}

function loadProgress(): Progress | null {
  try {
    const data = localStorage.getItem('edu_platform_progress');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load progress:', error);
    return null;
  }
}
```

### Dominio: Contenido de Cursos

#### RN-06: Tipos de Lección
**Descripción:** Cada unidad debe ser de tipo `teorico-quiz` o `laboratorio`.

**Lógica:**
- `teorico-quiz`: Explicación en Markdown + quiz de opción múltiple SIN editor de código
- `laboratorio`: Consigna + dataset + test suite + Monaco Editor
- No hay tercer tipo en MVP

**Validación:**
```typescript
const UnitTypeSchema = z.enum(['teorico-quiz', 'laboratorio']);

function validateUnitType(unit: Unit): boolean {
  return UnitTypeSchema.safeParse(unit.type).success;
}
```

#### RN-07: Validación de Contenido JSON
**Descripción:** Todo archivo de curso debe validar contra el esquema Zod antes de ser cargado.

**Lógica:**
- Al cargar `courses.json`, validar estructura
- Al cargar curso individual, validar esquema completo
- Si validación falla → mostrar error específico (ej. "Unit 5: missing field 'content'")

**Validación:**
```typescript
function loadCourse(courseId: string): Course {
  const courseData = JSON.parse(fs.readFileSync(`content/${courseId}.json`, 'utf-8'));
  const result = CourseSchema.safeParse(courseData);

  if (!result.success) {
    throw new Error(`Invalid course schema: ${result.error.message}`);
  }

  return result.data;
}
```

#### RN-08: Orden de Unidades
**Descripción:** Las unidades deben estar ordenadas secuencialmente (1, 2, 3...).

**Lógica:**
- Campo `order` debe ser único y secuencial
- No puede haber huecos (ej. 1, 2, 4)
- Sistema verifica al cargar curso

**Validación:**
```typescript
function validateUnitOrder(units: Unit[]): boolean {
  const orders = units.map(u => u.order).sort((a, b) => a - b);

  for (let i = 0; i < orders.length; i++) {
    if (orders[i] !== i + 1) return false;
  }

  return true;
}
```

### Dominio: Laboratorios y Test Suite

#### RN-09: Validación de SQL por Resultados
**Descripción:** En laboratorios, se valida el resultado de la query, no la sintaxis exacta.

**Lógica:**
- Usuario escribe query SQL
- Sistema ejecuta query contra dataset
- Sistema compara resultado rows con `expected` rows
- Si match (mismo orden y valores) → test pasa
- Si diferencia → test falla, muestra diferencia

**Validación:**
```typescript
function validateQueryResult(userResult: any[], expected: any[]): boolean {
  if (userResult.length !== expected.length) return false;

  for (let i = 0; i < userResult.length; i++) {
    if (!deepEqual(userResult[i], expected[i])) return false;
  }

  return true;
}

function deepEqual(obj1: any, obj2: any): boolean {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}
```

#### RN-10: Test Suite en Tiempo Real
**Descripción:** Los tests del laboratorio se marcan en verde/rojo mientras el usuario escribe.

**Lógica:**
- Monaco Editor tiene debounce (ej. 500ms) después de cada cambio
- Sistema ejecuta query y valida contra test suite
- Cada test item muestra check verde (✓) o cruz rojo (✗)
- Al completar todos tests → muestra mensaje "Laboratorio completado"

**Validación:**
```typescript
function runTestSuite(query: string, testSuite: TestItem[]): TestResult[] {
  const userResult = executeQuery(query);

  return testSuite.map(test => ({
    id: test.id,
    description: test.description,
    passed: validateQueryResult(userResult, test.expected)
  }));
}
```

### Dominio: Exámenes

#### RN-11: Examen Final Acumulativo
**Descripción:** El examen final incluye preguntas de todas las unidades del curso.

**Lógica:**
- Examen final se define al final del archivo JSON
- Debe incluir preguntas representativas de cada unidad
- No es simplemente la suma de exámenes parciales (diferentes preguntas)

**Validación:**
```typescript
function validateFinalExamCoverage(exam: Exam, units: Unit[]): boolean {
  const unitIds = new Set(units.map(u => u.id));
  const coveredUnits = new Set(exam.questions.map(q => q.unitId));

  return coveredUnits.size === unitIds.size;
}
```

#### RN-12: Feedback en Exámenes
**Descripción:** En quizzes de examen, mostrar feedback solo al final del examen (no al responder cada pregunta).

**Lógica:**
- Mientras responde → solo muestra selección del usuario
- Al enviar examen completo → muestra:
  - Puntaje total
  - Qué preguntas acertó/erró
  - Explicación de respuestas incorrectas

**Validación:**
```typescript
function renderExamQuestions(exam: Exam, isSubmitted: boolean): JSX.Element {
  return exam.questions.map((q, i) => (
    <QuestionComponent
      key={q.id}
      question={q}
      showFeedback={isSubmitted}
      userAnswer={userAnswers[i]}
    />
  ));
}
```

### Dominio: Generación de Cursos (Fase 2)

#### RN-13: Upload de Material
**Descripción:** Un usuario puede subir archivos PDF, DOCX, o TXT para generar un curso.

**Lógica:**
- Backend acepta `multipart/form-data`
- Límite de tamaño: 10MB (configurable)
- Mime types permitidos: `application/pdf`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `text/plain`
- Archivo se guarda en Storage (S3 o local)

**Validación:**
```typescript
function validateUpload(file: File): boolean {
  const allowedMimes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];
  const maxSize = 10 * 1024 * 1024; // 10MB

  return allowedMimes.includes(file.type) && file.size <= maxSize;
}
```

#### RN-14: Enriquecimiento Automático
**Descripción:** Si el material subido está incompleto, el LLM debe generar contenido adicional.

**Lógica:**
- LLM analiza material y detecta gaps:
  - Falta explicación de conceptos clave
  - Falta práctica/ejercicios
  - Falta evaluación
- Si gaps detectados → LLM genera contenido extra
- Usuario puede revisar y rechazar el enriquecimiento

**Validación:**
```typescript
function detectGaps(material: string): string[] {
  // Llama a LLM con prompt: "Analiza este material y lista gaps..."
  // Retorna: ["No hay explicación de normalización", "Faltan ejercicios de JOIN"]
}
```

#### RN-15: Validación Humana
**Descripción:** Los cursos generados por IA deben ser revisados por un humano antes de publicarse.

**Lógica:**
- Curso generado tiene estado `draft`
- Usuario puede editar contenido
- Usuario hace click en "Publicar" → estado cambia a `pending_review`
- (Opcional) Admin revisa y aprueba/rechaza
- Si aprobado → estado `published` → aparece en catálogo

**Validación:**
```typescript
function canPublishCourse(course: GeneratedCourse): boolean {
  return course.status === 'draft' && course.userReviewed === true;
}
```

#### RN-16: Costo de LLM
**Descripción:** Cada curso generado consume tokens de la API de LLM.

**Lógica:**
- Backend trackea tokens consumidos por generación
- Límite por usuario: 100,000 tokens/mes (configurable)
- Si usuario excede límite → mostrar mensaje "Límite alcanzado"

**Validación:**
```typescript
function canGenerateCourse(userId: string, currentTokens: number): boolean {
  const monthlyLimit = 100000;
  return currentTokens < monthlyLimit;
}
```

### Dominio: Catálogo de Cursos

#### RN-17: Registro Maestro
**Descripción:** `courses.json` es el registro maestro del catálogo.

**Lógica:**
- Frontend carga `courses.json` al inicio
- Este archivo lista todos los cursos disponibles
- Cada entrada tiene `file` path al JSON del curso
- Si un curso no está en `courses.json` → no aparece en catálogo

**Validación:**
```typescript
function loadCatalog(): CourseCatalog {
  const catalogData = JSON.parse(fs.readFileSync('courses.json', 'utf-8'));
  const result = CourseCatalogSchema.safeParse(catalogData);

  if (!result.success) {
    throw new Error(`Invalid catalog schema: ${result.error.message}`);
  }

  return result.data;
}
```

#### RN-18: Cursos Publicados
**Descripción:** Solo cursos con `status: 'published'` aparecen en catálogo público.

**Lógica:**
- En MVP, todos los cursos en `courses.json` están publicados
- En Fase 2, cursos en DB tienen campo `status`
- Frontend filtra: `WHERE status = 'published'`

**Validación:**
```typescript
function getPublishedCourses(courses: Course[]): Course[] {
  return courses.filter(c => c.status === 'published');
}
```

## Reglas Transversales

### RT-01: Idempotencia de Operaciones
**Descripción:** Operaciones críticas (guardar progreso, validar curso) deben ser idempotentes.

**Lógica:**
- Guardar progreso: si ya existe, sobrescribe (no duplica)
- Validar curso: mismo input → mismo output

### RT-02: Manejo de Errores
**Descripción:** Toda operación I/O (localStorage, fetch, file read) debe tener try/catch.

**Lógica:**
- Envolver en try/catch
- Loggear error
- Mostrar mensaje user-friendly
- No romper la app

### RT-03: Validación de Input
**Descripción:** Todo input de usuario debe validarse antes de procesarse.

**Lógica:**
- Frontend: validación con Zod
- Backend: validación con Zod/Pydantic
- Si invalid → mostrar error específico

### RT-04: Accesibilidad
**Descripción:** La interfaz debe ser accesible (WCAG AA).

**Lógica:**
- Usar elementos semánticos HTML
- ARIA labels donde necesario
- Contraste de colores suficiente
- Navegación por teclado

## Violaciones de Reglas

### Qué hacer si una regla se viola

1. **RN-01 (Linealidad)**: Si usuario intenta saltar unidad → mostrar mensaje "Completa la unidad actual primero"
2. **RN-02 (Bloqueo por examen)**: Si usuario intenta avanzar sin aprobar → mostrar modal "Rinde el examen parcial"
3. **RN-07 (Validación JSON)**: Si archivo inválido → mostrar error específico y no cargar curso
4. **RN-13 (Upload)**: Si archivo inválido → mostrar mensaje "Solo se aceptan PDF, DOCX, TXT hasta 10MB"
5. **RN-16 (Costo LLM)**: Si límite excedido → mostrar mensaje "Límite mensual alcanzado. Intenta el próximo mes."

### Logging de violaciones

```typescript
function logRuleViolation(ruleCode: string, context: any): void {
  console.error(`Rule violation: ${ruleCode}`, context);
  // Fase 2: enviar a servicio de logging (Sentry, Datadog)
}
```
