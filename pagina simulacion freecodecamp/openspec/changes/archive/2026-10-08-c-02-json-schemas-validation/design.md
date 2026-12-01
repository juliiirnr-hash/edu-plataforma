# Design

## Context

C-01 (foundation-setup) ya instala Zod como dependencia. Este change define la capa de validación que será usada por C-03 (course-loader-service) y C-10 (progress-tracking). La KB en `knowledge-base/04_modelo_de_datos.md` tiene esquemas borrador que sirven como base.

## Goals / Non-Goals

**Goals:**
- Definir esquemas Zod completos para todas las entidades del dominio
- Derivar tipos TypeScript con `z.infer<>` para type safety en toda la aplicación
- Crear funciones helper de validación con error handling
- Escribir tests unitarios para edge cases de validación

**Non-Goals:**
- Implementar carga de archivos JSON (C-03)
- Implementar persistencia en localStorage (C-10)
- Mapear errores a mensajes amigables en español (UX boundary - futuro)
- Implementar validación de SQL (C-09)

## Decisions

### 1. Estructura de archivos en `src/schemas/`

Organizar esquemas por entidad en archivos separados para maintainability:

```
src/schemas/
├── course.schema.ts      # CourseSchema, ExamSchema
├── unit.schema.ts        # UnitSchema, QuizItemSchema, DatasetSchema, TestItemSchema
├── progress.schema.ts    # ProgressSchema
└── index.ts              # Export todos los esquemas y tipos derivados
```

**Rationale:** Separación por entidad facilita encontrar y modificar esquemas específicos. `index.ts` centraliza exports.

**Alternativa considerada:** Un solo archivo `schemas.ts` con todos los esquemas. Rechazado porque dificulta maintainability a medida que crece el modelo.

### 2. Unión discriminada para Unit.content

Mantener duplicación de `markdown` en ambas ramas de la unión discriminada:

```typescript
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
```

**Rationale:** La duplicación es pequeña (un campo) y el beneficio de claridad es mayor. Si en el futuro necesitamos modificar `markdown` solo para un tipo, la estructura soporta ese cambio.

**Alternativa considerada:** Extraer `markdown` fuera de la unión. Rechazado porque pierde la garantía de que cada tipo tiene el campo en el lugar correcto.

### 3. Campo `type` en QuizItemSchema

Agregar campo `type: z.literal('quiz')` a QuizItemSchema para permitir unión discriminada en exam questions:

```typescript
const QuizItemSchema = z.object({
  type: z.literal('quiz'),
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(z.object({
    id: z.string().min(1),
    text: z.string().min(1),
    correct: z.boolean()
  })).min(2),
  explanation: z.string().optional()
});
```

**Rationale:** Uniones discriminadas de Zod requieren campo discriminante explícito. Hace el esquema más consistente y facilita serialización/deserialización futura.

**Alternativa considerada:** Usar `z.union()` sin discriminante. Rechazado porque no es type-safe en runtime y dificulta extender con nuevos tipos.

### 4. Manejo de null en Progress.finalExam

Usar `z.nullish()` para hacer todo el objeto `finalExam` opcional:

```typescript
finalExam: z.nullish(z.object({
  attemptedAt: z.string().datetime(),
  score: z.number().min(0).max(100),
  passed: z.boolean()
}))
```

**Rationale:** Representa mejor el estado de negocio ("el examen final aún no existe en el progreso"). Si `attemptedAt` y `score` son null pero `passed` es siempre false, hay inconsistencia semántica.

**Alternativa considerada:** Mantener campos individuales nullable dentro del objeto. Rechazado por inconsistencia semántica.

### 5. Mensajes de error de validación

Mantener errores técnicos por defecto de Zod en esquemas. Mapeo a mensajes amigables en español se hará en el boundary (C-03 o C-10).

**Rationale:** Esquemas deben mantenerse técnicos y legibles para desarrolladores. Mensajes amigables cambian según contexto (desarrollador vs usuario final). Separar lógica de validación de UX permite cambiar mensajes sin tocar esquemas.

**Alternativa considerada:** Agregar custom error messages en Zod. Rechazado porque acopla esquemas a UX específica.

### 6. Estrategia de testing

Tests unitarios para cada esquema + edge cases. NO tests de integración pesados.

**Rationale:** Esquemas Zod son funciones puras - tests unitarios son suficientes. Tests de integración de validación no agregan valor real (es solo llamada a `.parse()`). Edge cases son críticos: JSONs inválidos, campos extra, tipos incorrectos.

**Alternativa considerada:** Tests de integración que cargan archivos JSON y validan. Rechazado porque eso es parte de C-03 (course-loader-service).

### 7. Funciones helper de validación

Crear funciones wrapper que encapsulan `.parse()` y retornan tipos derivados:

```typescript
export function validateCourse(data: unknown): Course {
  return CourseSchema.parse(data);
}

export function validateProgress(data: unknown): Progress {
  return ProgressSchema.parse(data);
}
```

**Rationale:** Encapsula lógica de validación y proporciona API consistente. Permite agregar logging o mapeo de errores en el futuro sin cambiar código que usa los esquemas directamente.

**Alternativa considerada:** Usar `.parse()` directamente en código. Rechazado porque acopla a Zod API y dificulta cambiar estrategia de validación.

## Risks / Trade-offs

### Risk: Esquemas pueden desincronizarse con contenido JSON real
**Mitigation:** C-05 (content-bd1-mysql) y C-17 (content-bd2-postgres-nosql) validan los JSON con estos esquemas antes de commit. Agregar pre-commit hook para validar JSON contra esquemas.

### Risk: Cambios en esquemas pueden ser breaking changes
**Mitigation:** Versionar esquemas si es necesario. Para MVP, cambios menores son aceptables. Documentar cambios en CHANGES.md.

### Trade-off: Campos extra en JSON
**Decisión:** Usar `strict: false` por defecto en Zod para permitir campos extra en JSON. Esto permite forward compatibility si agregamos campos en el futuro sin breaking cambios.

### Trade-off: Performance de validación
**Decisión:** Validación runtime es negligible para contenido JSON de tamaño moderado (cursos con ~10 unidades). Si se vuelve problema, considerar validación lazy o cache de resultados.

## Open Questions

Ninguna. Todas las decisiones de diseño están resueltas y no afectan las specs ni el plan de implementación.
