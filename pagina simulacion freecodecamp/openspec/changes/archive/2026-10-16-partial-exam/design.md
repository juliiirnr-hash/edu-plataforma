# Design: partial-exam

## Context

Ver `proposal.md` (Why). Piezas existentes: `QuizComponent` (modo práctica con `onComplete`), `testSuiteEngine` (`executeQuery`/`validateResult`), `ExamBlockSchema` (`questions`, `passingScore` default 70), `progressService` (sin uso de `exams` aún). Contenido real de exámenes vacío (`partial: []`).

## Goals / Non-Goals

- Goals: rendir, corregir al final, puntuar, guardar intentos, reintentar.
- Non-Goals: timer (diferido), bloqueo de avance (próximo change), examen final, edición de exámenes.

## Decisions

- **`QuizComponent` con prop `mode: 'practice' | 'exam'` (default practice):** en modo exam no muestra Verificar/Reintentar por pregunta, no llama `onComplete`, solo reporta selección vía `onChange`. Alternativa (duplicar componente): descartada, el render de pregunta es idéntico.
- **`examService.ts` puro para puntaje:** `gradeExam(block, answers): { score, passed, details }`. Quiz: compara `optionId` vs opción `correct`. SQL: `executeQuery` + `validateResult().passed`. Sin UI, testeable sin DOM.
- **Respuestas SQL como texto en borrador:** el editor del examen es textarea simple (Monaco llega con LabComponent); el motor corre solo al enviar.
- **Intentos en `progress.exams[examId]`:** se agrega el intento (`attemptedAt`, `score`, `passed`) — el schema ya lo soporta (`Record` de intentos... verificar forma exacta al implementar; si el schema exige un solo intento por examen, se guarda el último).
- **`ExamPage` con estados `answering → grading → result`:** `grading` con spinner porque SQL puede tardar (init WASM); `result` con puntaje, feedback y Reintentar.

## Risks / Trade-offs

- [Risk] Tocar `QuizComponent` rompe modo práctica → Mitigación: default `practice` preserva comportamiento; tests existentes + nuevos de modo exam.
- [Risk] Exámenes reales vacíos: nada que probar end-to-end con datos → Mitigación: fixture de examen de ejemplo en tests + JSON de ejemplo documentado para contenido.
- [Risk] Init WASM en cada envío si el usuario nunca abrió un laboratorio → Mitigación: el motor ya cachea la instancia (`sqlPromise`).

## Migration Plan

Aditivo: 1 componente, 1 servicio, 1 ruta, extensión de 1 componente. Rollback: revertir. Sin migración de datos.

## Open Questions

Ninguna.
