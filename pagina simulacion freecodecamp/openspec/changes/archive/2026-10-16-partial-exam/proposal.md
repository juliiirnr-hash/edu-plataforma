# Proposal

## Why

Fase 4 exige exámenes parciales que bloqueen el avance, pero hoy solo existe práctica con corrección en vivo (QuizComponent) y un motor SQL sin UI de examen. Sin página de examen no hay puntaje, ni intentos, ni aprobación — y sin eso el bloqueo no tiene sobre qué operar.

## What Changes

- Nueva ruta `/course/:id/exam/:examId` (`ExamPage`) que carga el `ExamBlock` del JSON del curso.
- Preguntas quiz renderizadas con `QuizComponent` en modo examen (respuestas en borrador, sin corrección ni `onComplete` hasta el envío final).
- Preguntas SQL evaluadas con `testSuiteEngine` al enviar (no en tiempo real).
- Al enviar: puntaje calculado, comparación con `passingScore`, guardado del intento en `progress.exams`, pantalla de resultado con feedback y botón Reintentar.
- Timer opcional: desactivado por default en esta primera versión (decisión diferida con dato de uso).

## Capabilities

### New Capabilities

- `exam-system`: rendición de exámenes parciales (modo examen, puntaje, intentos, reintento).

### Modified Capabilities

Ninguna.

## Impact

- Afecta: `QuizComponent.tsx` (prop `mode="exam"` sin romper modo práctica), nuevo `ExamPage.tsx` + servicio `examService.ts` (cálculo de puntaje), `progressService.ts` (guardar intento).
- El bloqueo de avance queda explícitamente fuera: es el próximo change (necesita guards de ruta). Sin **BREAKING**.
