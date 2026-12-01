# Proposal

## Why

El modelo pedagógico híbrido del proyecto requiere unidades de tipo `teorico-quiz` donde los estudiantes leen teoría y responden quizzes de opción múltiple. Actualmente no existe el componente que renderiza estos quizzes, valida respuestas y maneja el flujo de interacción (selección → verificación → feedback → completado). Este change implementa ese componente crítico para el MVP.

## What Changes

- Crear `QuizComponent.tsx` en `src/components/quiz/`
- Implementar renderizado de múltiples preguntas de opción múltiple (2-4 opciones cada una)
- Implementar validación de respuesta con botón "Verificar" (no feedback inmediato al seleccionar)
- Implementar feedback visual: verde (correcto) + explicación, rojo (incorrecto) + explicación
- Implementar contador de progreso del quiz (ej. "2/5 preguntas")
- Implementar callback `onComplete` para notificar al padre cuando todas las preguntas se responden correctamente
- Integrar con `EditorPanel` para renderizar cuando `unit.type === 'teorico-quiz'`
- Integrar con `useProgress` hook (C-10) para marcar unidad como completada en localStorage

## Capabilities

### New Capabilities
- `quiz-component`: Define el comportamiento del componente de quiz para unidades teorico-quiz, incluyendo validación de respuestas, feedback visual, contador de progreso y notificación de completado.

### Modified Capabilities
- Ninguna (este change introduce nueva funcionalidad, no modifica comportamiento existente)

## Impact

- **Componentes UI**: Nuevo componente `QuizComponent.tsx` en `src/components/quiz/`
- **Integración**: `EditorPanel` necesita importar y renderizar `QuizComponent` condicionalmente
- **Dependencias**: Requiere que C-06 (theory-panel-component) esté completado (layout de 3 columnas funcional)
- **Dependencias futuras**: C-10 (progress-tracking) consumirá el callback `onComplete` de QuizComponent
- **Tests**: Unit tests para validación de respuestas, estados de UI, y localStorage persistencia
