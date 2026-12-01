# CHANGES — Secuencia de Implementación

> Índice canónico de todos los changes del proyecto Plataforma Educativa.
> Cada change es atómico: un agente puede implementarlo en una sesión (~4-6 horas).
> **Leer este archivo antes de ejecutar cualquier `/opsx:propose`.**

---

## Cómo usar este documento

1. **Identificar el change a implementar** — Lee el Scope y Dependencias.
2. **Leer la KB referenciada** — "Leer antes" lista los archivos y secciones específicas.
3. **Crear el change con OPSX** — `/opsx:propose C-NN-{nombre}` para generar proposal.md, design.md, tasks.md.
4. **Implementar las tareas** — `/opsx:apply C-NN-{nombre}` para ejecutar tasks.md.
5. **Archivar el change** — `/opsx:archive C-NN-{nombre}` para sincronizar specs y cerrar.
6. **Marcar el checkbox** — `[ ]` → `[x]` en este archivo cuando el change esté completado.

---

## Árbol de dependencias

```
C-01 foundation-setup
├── C-02 json-schemas-validation
├── C-03 course-loader-service
├── C-04 three-column-layout
├── C-05 sidebar-navigation
├── C-06 theory-panel-component
├── C-07 quiz-component
├── C-08 lab-monaco-editor
├── C-09 test-suite-engine
├── C-10 progress-tracking
├── C-11 partial-exam-component
├── C-12 final-exam-component
├── C-13 progress-blocking-logic
├── C-14 course-catalog-dashboard
├── C-15 course-detail-view
├── C-16 content-bd1-mysql
├── C-17 content-bd2-postgres-nosql
└── C-18 backend-foundation (Fase 2)
```

### Paralelismo por fase

**GATE 0: Foundation inicial** (C-01 ✓)
  → C-02 json-schemas-validation             [Frontend Core]
  → C-04 three-column-layout                 [Frontend Core]

**GATE 1: Core infrastructure** (C-02, C-04 ✓)
  → C-03 course-loader-service              [Frontend Core]
  → C-05 sidebar-navigation                 [Frontend Core]
  → C-06 theory-panel-component             [Frontend Core]

**GATE 2: Componentes pedagógicos** (C-03, C-05, C-06 ✓)
  → C-07 quiz-component                     [Frontend Core]
  → C-08 lab-monaco-editor                   [Frontend Core]
  → C-09 test-suite-engine                   [Frontend Core]
  → C-10 progress-tracking                  [Frontend Core]

**GATE 3: Sistema de evaluaciones** (C-07, C-08, C-09, C-10 ✓)
  → C-11 partial-exam-component             [Frontend Core]
  → C-12 final-exam-component               [Frontend Core]
  → C-13 progress-blocking-logic             [Frontend Core]

**GATE 4: UI de navegación** (C-11, C-12, C-13 ✓)
  → C-14 course-catalog-dashboard            [Frontend Core]
  → C-15 course-detail-view                  [Frontend Core]

**GATE 5: Contenido real** (C-14, C-15 ✓)
  → C-16 content-bd1-mysql                  [Frontend Core — si C-03 ✓]
  → C-17 content-bd2-postgres-nosql          [Frontend Core — si C-03 ✓]

**GATE 6: Backend foundation** (C-16, C-17 ✓)
  → C-18 backend-foundation                 [Backend Core]

### Camino crítico (13 changes — mínimo irreducible)

C-01 → C-02 → C-04 → C-03 → C-06 → C-08 → C-09 → C-10 → C-14 → C-16 → C-17

### Plan óptimo con 3 agentes

| Paso | Agente A (Frontend Core) | Agente B (Frontend Core) | Agente C (Backend Core) |
|------|--------------------------|--------------------------|-------------------------|
| 1 | C-01 foundation-setup | — | — |
| 2 | C-02 json-schemas-validation | C-04 three-column-layout | — |
| 3 | C-03 course-loader-service | C-05 sidebar-navigation | — |
| 4 | C-06 theory-panel-component | C-07 quiz-component | — |
| 5 | C-08 lab-monaco-editor | C-09 test-suite-engine | — |
| 6 | C-10 progress-tracking | C-11 partial-exam-component | — |
| 7 | C-12 final-exam-component | C-13 progress-blocking-logic | — |
| 8 | C-14 course-catalog-dashboard | C-15 course-detail-view | — |
| 9 | C-16 content-bd1-mysql | C-17 content-bd2-postgres-nosql | — |
| 10 | — | — | C-18 backend-foundation |

---

## FASE 1 — Foundation & Infrastructure

### [C-01] `foundation-setup`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear estructura de carpetas `edu-platform/frontend/` y `edu-platform/backend/`
  - Inicializar Vite + React + TypeScript en frontend/
  - Configurar Tailwind CSS (modo oscuro por default)
  - Configurar TypeScript path aliases (@/ → src/)
  - Configurar tsconfig.json con strict: true
  - Instalar dependencias base: react-router-dom, @monaco-editor/react, react-markdown, zod, @noeg/uselocalstorage
  - Crear estructura de directorios: src/components/, src/hooks/, src/services/, src/schemas/, src/types/
- **Dependencias**: ninguna
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/08_arquitectura_propuesta.md` §Estructura de Directorios
  - `knowledge-base/09_decisiones_y_supuestos.md` §D-01

### [C-02] `json-schemas-validation`
- **Estado**: `[x]` completado
- **Scope**:
  - Definir Zod schemas: CourseSchema, UnitSchema, QuizItemSchema, DatasetSchema, TestItemSchema, ExamSchema, ProgressSchema
  - Crear tipos TypeScript derivados con z.infer<>
  - Crear función validateCourse(data) que retorna Course o error
  - Crear función validateProgress(data) que retorna Progress o error
  - Tests: validación de JSON inválido, validación de JSON válido
- **Dependencias**: `C-01`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/04_modelo_de_datos.md` §JSON Schema
  - `knowledge-base/08_arquitectura_propuesta.md` §Type Safety with Zod

### [C-03] `course-loader-service`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear courseService.getCourse(id) que carga JSON de content/
  - Crear courseService.getCatalog() que carga courses.json
  - Validar cada curso con CourseSchema antes de retornar
  - Manejar errores de carga con mensajes user-friendly
  - Tests: carga de curso válido, carga de curso inválido, carga de catálogo
- **Dependencias**: `C-02`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/07_flujos_principales.md` §Flujo 1
  - `knowledge-base/08_arquitectura_propuesta.md` §Service Layer

### [C-04] `three-column-layout`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear AppLayout component con 3 columnas (sidebar | content | editor)
  - Sidebar: ancho fijo 250px, scrollable
  - Centro: flexible, scrollable para Markdown
  - Derecha: flexible 40% o ancho fijo 400px, scrollable
  - Modo oscuro: bg-gray-900, text-gray-100
  - Responsive: colapsar sidebar en mobile
  - Tests: renderizado en desktop, mobile
- **Dependencias**: `C-01`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/08_arquitectura_propuesta.md` §Estructura de Directorios
  - `capturas_freecodecamp/` (referencias visuales)

---

## FASE 2 — Core Pedagogical Components

### [C-05] `sidebar-navigation`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear Sidebar component que lista unidades del curso
  - Indicador visual de unidad actual (highlight)
  - Indicador de unidades completadas (check verde)
  - Indicador de unidades bloqueadas (lock gris)
  - Click en unidad → navega a /courses/:id/units/:unitId
  - Tests: navegación entre unidades, indicadores visuales
- **Dependencias**: `C-04`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-1.2
  - `knowledge-base/07_flujos_principales.md` §Flujo 1

### [C-06] `theory-panel-component`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear TheoryPanel component que renderiza Markdown
  - Usar react-markdown con plugins: remark-gfm, rehype-highlight
  - Custom components para headings, code blocks (syntax highlighting SQL)
  - Sanitización XSS (react-markdown es seguro por default)
  - Overflow container para scrolling
  - Tests: renderizado de Markdown complejo, code blocks con SQL
- **Dependencias**: `C-04`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-2.1, HU-2.3
  - `.atl/skill-registry.md` §react-markdown

### [C-07] `quiz-component`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear QuizComponent para unidades teorico-quiz
  - Renderizar pregunta con 2-4 opciones de selección
  - Al seleccionar opción → validar respuesta
  - Feedback inmediato: correcto (verde + explicación) o incorrecto (rojo + explicación)
  - Si correcto → marcar unidad como completada en localStorage
  - Tests: quiz correcto, quiz incorrecto, localStorage persistencia
- **Dependencias**: `C-06`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-2.1
  - `knowledge-base/07_flujos_principales.md` §Flujo 2

### [C-08] `lab-monaco-editor`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear LabComponent con Monaco Editor para unidades laboratorio
  - Configurar Monaco: defaultLanguage="sql", theme="vs-dark"
  - Consigna y dataset en panel central (TheoryPanel reutilizable)
  - onChange con debounce 500ms para test suite
  - onMount para acceder editor instance
  - Tests: renderizado editor, syntax highlighting SQL, debounce
- **Dependencias**: `C-06`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-2.2
  - `.atl/skill-registry.md` §@monaco-editor/react

### [C-09] `test-suite-engine`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear TestSuite component que muestra checklist de tests
  - Ejecutar query SQL (simulado en MVP, real en Fase 2)
  - Comparar resultado con expected (deepEqual)
  - Marcar tests: verde (✓) si match, rojo (✗) si no match
  - Mostrar diferencia si falla
  - Tests: validación de query correcta, query incorrecta, test suite completo
- **Dependencias**: `C-08`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-2.2
  - `knowledge-base/05_reglas_de_negocio.md` §RN-09

### [C-10] `progress-tracking`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear hook useProgress(courseId) con @noeg/uselocalstorage
  - Estructura de progreso: { completedUnits, currentUnit, exams, finalExam }
  - Guardar progreso en localStorage con try/catch wrapper
  - Función markUnitComplete(unitId)
  - Función markExamComplete(examId, score, passed)
  - Tests: guardar progreso, cargar progreso, localStorage falla (modo privado)
- **Dependencias**: `C-07`, `C-09`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/05_reglas_de_negocio.md` §RN-05
  - `.atl/skill-registry.md` §@noeg/uselocalstorage

---

## FASE 3 — Evaluation System

### [C-11] `partial-exam-component`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear PartialExamComponent para exámenes parciales
  - Renderizar preguntas (quizzes + laboratorio) sin feedback inmediato
  - Botón "Enviar examen" → calcular puntaje
  - Mostrar resultados: puntaje total, respuestas correctas/incorrectas
  - Si score ≥ 70% → passed=true, desbloquear siguientes unidades
  - Si score < 70% → passed=false, permitir reintentar
  - Tests: examen aprobado, examen no aprobado, reintentos
- **Dependencias**: `C-07`, `C-09`, `C-10`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-3.1
  - `knowledge-base/07_flujos_principales.md` §Flujo 4
  - `knowledge-base/05_reglas_de_negocio.md` §RN-03

### [C-12] `final-exam-component`
- **Estado**: `[x]` completado
- **Scope**:
  - Crear FinalExamComponent para examen final acumulativo
  - Mismo flujo que PartialExamComponent
  - Si aprueba → marcar curso como completado en localStorage
  - Mostrar mensaje de felicitación + (opcional) badge
  - Tests: examen final aprobado, examen final no aprobado
- **Dependencias**: `C-11`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-3.2
  - `knowledge-base/07_flujos_principales.md` §Flujo 5
  - `knowledge-base/05_reglas_de_negocio.md` §RN-11

### [C-13] `progress-blocking-logic`
- **Estado**: `[x]` completado
- **Scope**:
  - Implementar RN-01: linealidad del progreso
  - Implementar RN-02: bloqueo por examen parcial (cada 4 unidades)
  - Función canAccessUnit(currentUnitId, targetUnitId, progress)
  - Función isBlockedByPartialExam(unitIndex, progress)
  - Modal de bloqueo si usuario intenta avanzar sin aprobar examen
  - Tests: bloqueo por unidad no completada, bloqueo por examen no aprobado
- **Dependencias**: `C-10`, `C-11`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/05_reglas_de_negocio.md` §RN-01, RN-02
  - `knowledge-base/07_flujos_principales.md` §Flujo 4

---

## FASE 4 — Navigation UI

### [C-14] `course-catalog-dashboard`
- **Estado**: `[ ]` pendiente
- **Scope**:
  - Crear Dashboard component que lista cursos de courses.json
  - Cada curso: título, descripción, dificultad, horas estimadas
  - Filtros por categoría y dificultad
  - Indicador de progreso si curso iniciado
  - Click en curso → navegación a /courses/:id
  - Tests: renderizado catálogo, filtros, indicadores de progreso
- **Dependencias**: `C-03`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-1.1
  - `knowledge-base/07_flujos_principales.md` §Flujo 1

### [C-15] `course-detail-view`
- **Estado**: `[ ]` pendiente
- **Scope**:
  - Crear CourseDetail component en /courses/:id
  - Mostrar: título, descripción, autor, lista de unidades
  - Cada unidad: título, tipo (teorico-quiz/laboratorio), orden
  - Indicador de unidades completadas
  - Botón "Comenzar curso" o "Continuar"
  - Preview de primeras 2 unidades (sin acceso completo)
  - Tests: vista detalle, botón comenzar, botón continuar
- **Dependencias**: `C-14`
- **Governance**: BAJO
- **Leer antes**:
  - `knowledge-base/06_funcionalidades.md` §HU-1.2
  - `knowledge-base/07_flujos_principales.md` §Flujo 1

---

## FASE 5 — Real Content Integration

### [C-16] `content-bd1-mysql`
- **Estado**: `[x]` completado
- **Scope**:
  - Analizar archivos_cursos/curso-basededatos1/
  - Definir estructura de unidades (8-12 unidades recomendado)
  - Crear content/bd1-mysql.json con:
    - Units teorico-quiz (teoría + quizzes)
    - Units laboratorio (datasets + test suites)
    - Examen parcial (cada 4 unidades)
    - Examen final
  - Validar con CourseSchema
  - Agregar entrada a courses.json
  - Tests: validación JSON, carga del curso
- **Dependencias**: `C-03`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/04_modelo_de_datos.md` §JSON Schema
  - `archivos_cursos/curso-basededatos1/`

### [C-17] `content-bd2-postgres-nosql`
- **Estado**: `[x]` completado
- **Scope**:
  - Analizar archivos_cursos/curso-basededatos2/
  - Definir estructura de unidades (8-12 unidades recomendado)
  - Crear content/bd2-postgres-nosql.json con:
    - Units teorico-quiz (PostgreSQL + NoSQL)
    - Units laboratorio (datasets + test suites)
    - Examen parcial (cada 4 unidades)
    - Examen final
  - Validar con CourseSchema
  - Agregar entrada a courses.json
  - Tests: validación JSON, carga del curso
- **Dependencias**: `C-03`
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/04_modelo_de_datos.md` §JSON Schema
  - `archivos_cursos/curso-basededatos2/`

---

## FASE 6 — Backend Foundation (Fase 2)

### [C-18] `backend-foundation`
- **Estado**: `[x]` completado
- **Scope**:
  - Inicializar backend en edu-platform/backend/
  - Framework: Express.js + TypeScript (o FastAPI - decisión pendiente)
  - Configurar Prisma ORM con PostgreSQL
  - Definir schema Prisma: users, courses, units, exams, progress, exam_attempts
  - Crear endpoints placeholder: GET /api/courses, GET /api/courses/:id
  - Configurar Zod validation middleware
  - Tests: conexión DB, endpoints placeholder
- **Dependencias**: ninguna (preparación para Fase 2)
- **Governance**: MEDIO
- **Leer antes**:
  - `knowledge-base/04_modelo_de_datos.md` §Fase 2 - Base de Datos Relacional
  - `knowledge-base/08_arquitectura_propuesta.md` §Backend
  - `knowledge-base/09_decisiones_y_supuestos.md` §DP-03

---

## Resumen

**Total changes:** 18
**Total fases:** 6
**Camino crítico:** 13 changes
**Gates de paralelismo:** 6

**Progreso actual:** 16/18 cambios completados

**Cambios pendientes:**
- C-14 course-catalog-dashboard
- C-15 course-detail-view

**Próximo change recomendado:** `C-14` (course-catalog-dashboard)

Para arrancar: `/opsx:propose C-14-course-catalog-dashboard`
