# Design

## Context

El proyecto sigue una arquitectura de componentes React con separación de concerns: View Layer (componentes presentacionales), Business Logic Layer (custom hooks), y Data Layer (servicios). C-06 (theory-panel-component) ya implementó el layout de 3 columnas y el panel central de Markdown. Este change añade el componente de quiz para el panel derecho en unidades de tipo `teorico-quiz`.

El modelo de datos (C-02) define el schema de `QuizItem` con opciones marcadas con `correct: boolean`. La persistencia de progreso (C-10) implementará `useProgress` hook para localStorage. Este change no implementa C-10, pero prepara la integración mediante el callback `onComplete`.

## Goals / Non-Goals

**Goals:**
- Implementar QuizComponent como componente presentacional con lógica de validación de respuestas
- Separar responsabilidades: QuizComponent valida + notifica, padre maneja navegación, useProgress maneja persistencia
- Soportar múltiples preguntas por unidad con contador de progreso
- Integrar con EditorPanel para renderizado condicional

**Non-Goals:**
- Implementar `useProgress` hook (C-10) - este change solo prepara la integración
- Manejar navegación a siguiente unidad o bloqueos por examen (C-13) - delegado al padre
- Validar esquemas Zod (C-02) - ya implementado, QuizComponent asume datos validados

## Decisions

### 1. Separación de Responsabilidades

**Decisión:** QuizComponent solo valida respuestas y notifica completado. No maneja localStorage ni navegación.

**Rationale:**
- Separación de concerns: lógica de UI vs lógica de negocio vs lógica de persistencia
- QuizComponent es presentacional + validación local (responsabilidad única)
- `useProgress` (C-10) centraliza toda la lógica de localStorage con try/catch (RN-05)
- Padre (UnitView) maneja navegación y verificación de bloqueos por examen (RN-02)

**Alternativa considerada:** QuizComponent maneja localStorage directamente.
**Por qué no:** Duplicaría lógica de try/catch, violaría RN-05 (manejo centralizado de errores), dificultaría testing.

### 2. Estado del QuizComponent

**Decisión:** Estado local para cada pregunta (selectedOption, isSubmitted, isCorrect) + estado global para progreso (completedQuestions).

**Rationale:**
- Cada pregunta tiene su propio ciclo de vida (seleccionar → verificar → feedback/reintentar)
- Estado global tracking de preguntas completadas para el contador y el callback `onComplete`
- React state management estándar sin necesidad de librerías externas

**Alternativa considerada:** Estado global con Context/Zustand.
**Por qué no:** Overkill para componente UI con scope local. State management global es útil para cross-component (C-10).

### 3. Callback `onComplete` vs Evento

**Decisión:** Prop callback `onComplete()` invocado cuando todas las preguntas se responden correctamente.

**Rationale:**
- Más simple que evento custom de React
- Explícito: padre sabe cuándo invocar `markUnitComplete`
- Fácil de testear (mock callback)

**Alternativa considerada:** Evento custom `quizCompleted`.
**Por qué no:** Más complejo, callbacks son suficientes para este caso.

### 4. Botón "Verificar" vs Validación Inmediata

**Decisión:** Requerir botón "Verificar" para validar respuesta, no feedback inmediato al seleccionar.

**Rationale:**
- Evita feedback accidental por click equivocado
- Da tiempo al usuario de reconsiderar antes de confirmar
- Consistente con modelo pedagógico (pensar antes de responder)

**Alternativa considerada:** Validación inmediata al seleccionar.
**Por qué no:** Más rápido pero puede ser frustrante, menor intención pedagógica.

### 5. Contador de Progreso

**Decisión:** Contador muestra "preguntas completadas / total" (ej. "3/5").

**Rationale:**
- Feedback de progreso al usuario
- Motivación gamificada
- Claridad sobre cuánto falta

**Alternativa considerada:** Barra de progreso visual.
**Por qué no:** Contador textual es más simple y suficiente. Barra visual puede ser C-14+.

### 6. Integración con EditorPanel

**Decisión:** EditorPanel renderiza QuizComponent cuando `unit.type === 'teorico-quiz'`, LabComponent cuando `unit.type === 'laboratorio'`.

**Rationale:**
- Segregación clara por tipo de unidad (RN-06)
- Discriminated union pattern (ya en Zod schema de C-02)
- Evita renderizar ambos componentes innecesariamente

**Alternativa considerada:** Un solo componente genérico que maneja ambos tipos.
**Por qué no:** Violaría RN-06 (tipos explícitos), complicaría lógica innecesariamente.

## Risks / Trade-offs

### [Risk] localStorage falla durante marcado de completado
**Mitigación:** useProgress (C-10) maneja try/catch y muestra mensaje error. QuizComponent no asume éxito de persistencia.

### [Risk] Quiz con 0 preguntas
**Mitigación:** Zod schema (C-02) valida que `quiz` array tenga al menos 1 elemento. QuizComponent asume datos válidos.

### [Risk] Quiz con pregunta sin opción correcta
**Mitigación:** Zod schema valida que al menos una opción tenga `correct: true`. QuizComponent asume datos válidos.

### [Trade-off] Reintentos ilimitados
**Consideración:** RN-04 permite reintentos ilimitados en MVP. Fase 2 podría agregar cooldown.
**Trade-off:** MVP prioriza UX sobre anti-cheating.Cooldown es mejora futura (C-11+).

## Open Questions

Ninguna. Todas las decisiones técnicas y arquitectónicas están resueltas. Las dependencias (C-06, C-10) están claras en el árbol de dependencias del CHANGES.md.
