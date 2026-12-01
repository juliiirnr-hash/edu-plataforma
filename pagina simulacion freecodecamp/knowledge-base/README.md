# Knowledge Base - Plataforma Educativa

Esta Knowledge Base documenta la arquitectura, diseño y decisiones de la plataforma educativa tipo freeCodeCamp especializada en materias teóricas complejas (empezando con Bases de Datos 1 y 2).

## Estructura de la KB

La KB sigue el formato canónico de 10 archivos:

| # | Archivo | Descripción |
|---|---------|-------------|
| 01 | [01_vision_y_objetivos.md](./01_vision_y_objetivos.md) | Propósito, objetivos por actor, alcance del proyecto (MVP y Fase 2) |
| 02 | [02_descripcion_general.md](./02_descripcion_general.md) | Stack tecnológico, arquitectura general, integraciones externas |
| 03 | [03_actores_y_roles.md](./03_actores_y_roles.md) | Actores del sistema, tabla RBAC, permisos, rutas públicas/privadas |
| 04 | [04_modelo_de_datos.md](./04_modelo_de_datos.md) | Entidades, ERD, relaciones, seed data, validación Zod |
| 05 | [05_reglas_de_negocio.md](./05_reglas_de_negocio.md) | Reglas codificadas por dominio (RN-XX) con código de validación |
| 06 | [06_funcionalidades.md](./06_funcionalidades.md) | Historias de usuario organizadas por épica |
| 07 | [07_flujos_principales.md](./07_flujos_principales.md) | Flujos extremo a extremo con diagramas de secuencia |
| 08 | [08_arquitectura_propuesta.md](./08_arquitectura_propuesta.md) | Patrones, estructura de directorios, seguridad, performance |
| 09 | [09_decisiones_y_supuestos.md](./09_decisiones_y_supuestos.md) | Decisiones de diseño documentadas + supuestos inferidos |
| 10 | [10_preguntas_abiertas.md](./10_preguntas_abiertas.md) | Inconsistencias detectadas + preguntas abiertas priorizadas |

## Resumen del Proyecto

### Propósito
Construir una plataforma educativa interactiva tipo freeCodeCamp especializada en materias teóricas complejas (empezando con Bases de Datos 1 y 2) que combine teoría profunda, práctica guiada y evaluaciones integradoras.

### Stack Tecnológico

**Frontend:**
- Vite + React + TypeScript
- Monaco Editor
- Zod (validación)
- localStorage (persistencia MVP)

**Backend:**
- Node.js 18+ + Express.js (o FastAPI/Python - por definir)
- PostgreSQL (Fase 2)
- Prisma ORM
- JWT (Fase 2)

**Fase 2 - Generación de Cursos:**
- LLM API (OpenAI GPT-4 o Anthropic Claude)
- Document parsers (PDF, DOCX)
- Storage (S3 o local)

### Modelo Pedagógico

- **Unidades teóricas (`teorico-quiz`)**: Explicación profunda en Markdown + quizzes de opción múltiple SIN editor de código
- **Laboratorios (`laboratorio`)**: Consignas + datasets + Test Suite (validación de resultados) + Monaco Editor
- **Evaluaciones**: Exámenes parciales (cada 4 unidades) + examen final acumulativo
- **Linealidad**: Progreso bloqueado hasta aprobar evaluaciones

### Fases del Proyecto

**MVP (Fase 1):**
- Client-side puro (Vite + React)
- Cursos pre-definidos en JSON (bd1-mysql.json, bd2-postgres-nosql.json)
- Sin backend (pero arquitectura preparada)
- Persistencia en localStorage

**Fase 2 (Generación de Cursos):**
- Upload de material (PDF, DOCX, TXT)
- Generación de cursos por LLM
- Enriquecimiento automático de contenido incompleto
- Validación humana antes de publicar
- Backend API + PostgreSQL

## Decisiones Clave

- **D-01:** Vite + React + TypeScript para frontend
- **D-02:** Backend desde el inicio (Enfoque C) para facilitar transición a Fase 2
- **D-03:** Crear carpeta `edu-platform/` dentro del workspace
- **D-04:** Validar SQL por resultados (no sintaxis exacta)
- **D-05:** localStorage para persistencia en MVP
- **D-06:** Solo dos tipos de lección: `teorico-quiz` y `laboratorio`
- **D-07:** Exámenes parciales cada 4 unidades
- **D-08:** Reintentos ilimitados de exámenes en MVP

## Preguntas Abiertas Prioritarias

1. **I-05:** Crear estructura de carpetas `edu-platform/` (bloquea implementación)
2. **DP-01:** Framework de estilos (CSS Modules vs Tailwind)
3. **DP-02:** State management (Context vs Zustand)
4. **DP-03:** Backend framework (Express vs FastAPI)
5. **P1:** Validación de SQL en laboratorios (estricta vs flexible)

## Ubicación del Proyecto

El proyecto se desarrollará en:
```
pagina simulacion freecodecamp/
├── edu-platform/              ← Raíz del proyecto (a crear)
│   ├── frontend/              ← Vite + React + TypeScript
│   ├── backend/               ← API (Express/FastAPI)
│   ├── content/               ← Cursos en JSON
│   └── courses.json           ← Registro maestro
├── archivos_cursos/           ← Materiales de estudio (fuente)
├── capturas_freecodecamp/     ← Referencias UI
├── discovery/                 ← Análisis de freeCodeCamp
└── knowledge-base/            ← Esta KB
```

## Referencias

- **freeCodeCamp:** https://www.freecodecamp.org (referencia UI/UX)
- **Materiales de estudio:** `archivos_cursos/curso-basededatos1/` y `archivos_cursos/curso-basededatos2/`
- **Referencias visuales:** `capturas_freecodecamp/`
- **Discovery:** `discovery/discovery.md` (análisis de freeCodeCamp como referencia pedagógica)

## Próximos Pasos

1. Crear estructura de carpetas `edu-platform/`
2. Decidir framework de estilos y state management
3. Decidir backend framework (Express vs FastAPI)
4. Implementar MVP (Fase 1)
5. Planificar Fase 2 (generación de cursos)

## Fecha de Creación

2026-10-06

## Versión

1.0 - Knowledge Base inicial creada desde cero (Mode B interactive)
