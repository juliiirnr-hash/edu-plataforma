# Design: real-content-validation

## Context

Ver `proposal.md` (Why). Estado actual: `bd1-mysql.json` y `bd2-postgres-nosql.json` existen pero solo tienen 1 unidad cada uno y sin exámenes (`partial: []`, `final.questions: []`). `contentService.ts` ya valida con `CourseSchema.parse()` al cargar. El contenido debe basarse en `archivos_cursos/curso-basededatos1/` y `archivos_cursos/curso-basededatos2/`.

## Goals / Non-Goals

- Goals: JSONs de BD1 y BD2 con 10 unidades cada uno, teoría en Markdown, quizzes, laboratorios, exámenes parciales (unidades 4 y 8), examen final (unidad 10), validados con Zod.
- Non-Goals: creación automática de cursos con LLM (Fase 2), backend de autenticación, subida de archivos por usuarios.

## Decisions

- **Contenido basado en archivos_cursos/:** los temas y estructura se extraen de los archivos de estudio existentes. Si el material es incompleto, se enriquece con investigación adicional (regla dura del proyecto).
- **Unidades de laboratorio:** incluyen `dataset` (schema SQL + data INSERT) y `testSuite` (consultas con `expected`) para que el motor `testSuiteEngine` las valide.
- **Exámenes parciales:** unidades 4 y 8 son de tipo `teorico-quiz` con preguntas que cubren las unidades previas. `passingScore: 70`.
- **Examen final:** unidad 10, acumulativo, `passingScore: 70`.
- **Script de validación:** `edu-platform/frontend/scripts/validate-course-content.js` que lee un JSON de curso y valida con `CourseSchema`. Se ejecuta como `node scripts/validate-course-content.js <archivo>`. No es parte del build de Vite, es una herramienta de desarrollo para validar antes de commitear.
- **No se modifica `contentService.ts`:** ya valida con Zod al cargar; el cambio solo asegura que los JSONs cumplan el schema.

## Risks / Trade-offs

- [Risk] Escribir todo el contenido Markdown y quizzes a mano es lento → Mitigación: basarse en `archivos_cursos/` y reutilizar patrones de cuestionario.
- [Risk] Los JSON de laboratorio necesitan `expected` correcto en `testSuite` → Mitigación: probar cada consulta SQL contra el dataset antes de commitear.
- [Risk] `CourseSchema.validate()` puede fallar si un campo falta → Mitigación: correr el script de validación sobre ambos JSON antes de terminar el change.

## Migration Plan

Aditivo sobre archivos JSON existentes. Rollback: restaurar JSONs originales. Sin migración de datos.

## Open Questions

Ninguna.
