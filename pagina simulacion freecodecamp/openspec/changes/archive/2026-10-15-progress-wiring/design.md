# Design: progress-wiring

## Context

Ver `proposal.md` (Why). `QuizComponent` ya dispara `onComplete` al 100% correcto; `EditorPanel` ya acepta `quiz`/`onComplete`; `AppLayout` hoy no pasa ninguno (quiz vacío, noop). `Sidebar` lee `getProgress` en render.

## Goals / Non-Goals

- Goals: loop visible aprobar → check, con estado local mínimo.
- Non-Goals: hook global (decisión C-05 vigente), bloqueo secuencial, exámenes, UI de laboratorio.

## Decisions

- **Refresco vía `useState` en `AppLayout`:** `const [completed, setCompleted] = useState<string[]>(() => getProgress(courseId).completedUnits)` + `handleComplete` que llama `markUnitComplete` y actualiza el estado. `Sidebar` recibe `completedUnits` por props y deja el import del servicio. Alternativa (hook global): descartada, un escritor y un lector bajo el mismo padre no la justifican.
- **Sincronizar estado al cambiar de curso:** el estado inicializa por `courseId`; efecto que lo re-lee si `courseId` cambia (evita mostrar completadas de otro curso).
- **Quiz real por props:** `quiz={unit?.content.type === 'teorico-quiz' ? unit.content.quiz : []}`. Si la unidad es laboratorio, `EditorPanel` sigue su rama actual (placeholder) — el contrato `onComplete` queda para su UI futura.
- **Sin cambios en `QuizComponent`:** su semántica ("todo correcto → onComplete una vez") ya es la requerida.

## Risks / Trade-offs

- [Risk] Dos pestañas abiertas desincronizan el estado local → Mitigación: al navegar se re-renderiza y re-lee; el caso multipesaña simultánea se acepta (sin backend no hay fuente única mejor).
- [Risk] Futuro tercer consumidor del progreso obligaría a revisar esta decisión → Mitigación: documentado; migrar a hook entonces, no ahora.

## Migration Plan

Aditivo en 2 componentes. Rollback: revertir ambos archivos. Sin migración de datos (el storage ya existe).

## Open Questions

Ninguna.
