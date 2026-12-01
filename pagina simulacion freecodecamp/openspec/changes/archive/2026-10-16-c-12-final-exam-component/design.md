# Design

## Context

El proyecto ya tiene implementado `PartialExamComponent` (C-11) que maneja el flujo de exámenes parciales: renderizado de preguntas sin feedback, cálculo de puntaje al enviar, y persistencia en localStorage. El componente utiliza:
- `ExamQuestionList` para renderizar preguntas (quiz + SQL)
- `ExamResultDisplay` para mostrar resultados al final
- `useProgress` hook (C-10) para guardar intentos de examen
- `examService.ts` para cargar exámenes del JSON del curso

El stack es React + TypeScript + Zod + localStorage. La restricción crítica es mantener consistencia con el flujo de examen parcial existente.

## Goals / Non-Goals

**Goals:**
- Implementar examen final acumulativo reutilizando máximo de código de C-11
- Verificar que todas las unidades estén completadas antes de permitir acceso
- Marcar curso como completado en localStorage al aprobar examen final
- Mostrar pantalla de felicitación con badge opcional

**Non-Goals:**
- Cambiar el flujo de examen parcial existente
- Implementar certificación PDF (futuro - FO-1)
- Cambiar la lógica de validación de exámenes (ya está en C-11)
- Modificar el esquema de cursos (CourseSchema ya soporta finalExam)

## Decisions

### Decisión 1: Extender PartialExamComponent en lugar de crear componente genérico

**Opción elegida:** Opción A - Crear `FinalExamComponent` que reutiliza componentes de C-11 vía composición.

**Rationale:**
- C-11 ya implementa el 80% de la lógica necesaria (renderizado, validación, cálculo de puntaje)
- Solo se agregan 2 responsabilidades específicas: verificación de unidades completadas + marcado de curso completado
- Menor riesgo de breaking changes en otros cambios
- Governance MEDIO se mantiene con checkpoints en la lógica nueva

**Alternativas consideradas:**
- Opción B (componente genérico ExamComponent con props): Mayor complejidad, props explosion, no justificado para solo 2 tipos de examen
- Opción C (micro-componentes componibles): Más boilerplate, testing más granular pero no necesario para MVP

### Decisión 2: Agregar función markCourseCompleted() en useProgress hook

**Rationale:**
- El hook `useProgress` (C-10) ya gestiona persistencia de progreso en localStorage
- Agregar `markCourseCompleted(courseId)` mantiene toda la lógica de progreso en un solo lugar
- Sigue el patrón existente de `markUnitComplete()` y `markExamComplete()`

**Alternativa:** Crear hook separado `useCourseCompletion` - añadiría complejidad sin beneficio claro.

### Decisión 3: Verificación de unidades completadas en FinalExamComponent (no en routing)

**Rationale:**
- La verificación es específica del examen final, no una regla de routing general
- Permite mostrar mensaje específico ("faltan X unidades") antes de cargar el examen
- Si el usuario completa la última unidad, el botón de examen final aparece naturalmente

**Alternativa:** Verificar en route guard - sería demasiado genérico y dificultaría mensajes específicos.

### Decisión 4: CompletionScreen como componente separado

**Rationale:**
- Pantalla de felicitación es específica del examen final
- Reutilizable si en el futuro se agregan otros tipos de certificación
- Facilita testing independiente

**Alternativa:** Inline en FinalExamComponent - menor separación de responsabilidades.

## Architecture

```
[ FinalExamComponent ]
        |
        +---> reutiliza [ ExamQuestionList ] (de C-11)
        |
        +---> reutiliza [ ExamResultDisplay ] (de C-11)
        |
        +---> agrega [ CompletionScreen ] (nuevo)
        |
        +---> llama markCourseCompleted() en useProgress
        |
        +---> verifica allUnitsCompleted() antes de cargar
```

### Data Flow

1. Usuario completa última unidad → sistema muestra botón "Rendir examen final"
2. Click en botón → `FinalExamComponent` verifica `progress.completedUnits.length === course.units.length`
3. Si incompleto → muestra modal "Faltan X unidades"
4. Si completo → carga examen final del JSON (`course.finalExam`)
5. Usuario responde → mismo flujo que examen parcial (sin feedback)
6. Al enviar → calcula puntaje, si ≥ passingScore:
   - Llama `markCourseCompleted(courseId)`
   - Muestra `CompletionScreen` con badge
7. Si no aprueba → permite reintentar (misma lógica que C-11)

### Schema Changes

**ProgressSchema** (extensión):
```typescript
{
  courseId: string
  completedUnits: string[]
  currentUnit: string
  exams: {
    'partial-1': { attemptedAt, score, passed }
    'partial-2': { attemptedAt, score, passed }
  }
  finalExam: { attemptedAt, score, passed }
  completedAt: timestamp // NUEVO - fecha de completitud del curso
}
```

## Risks / Trade-offs

**Riesgo:** Si C-11 cambia significativamente, puede romper reutilización en C-12.
**Mitigación:** C-12 depende explícitamente de C-11 en CHANGES.md (gate 3). Si C-11 cambia, revisar C-12.

**Trade-off:** Acoplamiento entre FinalExamComponent y PartialExamComponent.
**Justificación:** Aceptable para MVP con solo 2 tipos de examen. Si se agregan más tipos, refactorizar a componente genérico (Opción B).

**Riesgo:** localStorage puede fallar al guardar completedAt.
**Mitigación:** Ya envuelto en try/catch en useProgress (C-10, RN-05).

## Open Questions

Ninguna - todas las decisiones técnicas están resueltas y no afectan los specs.
