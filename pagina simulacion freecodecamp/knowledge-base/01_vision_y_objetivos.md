# 01. Visión y Objetivos

## Propósito del Proyecto

Construir una plataforma educativa interactiva tipo freeCodeCamp especializada en materias teóricas complejas (empezando con Bases de Datos 1 y 2) que combine:

- **Teoría profunda**: Explicaciones detalladas con ejemplos prácticos (no solo snippets breves)
- **Práctica guiada**: Laboratorios con test suite en tiempo real
- **Evaluaciones integradoras**: Exámenes parciales y finales que validan comprensión
- **UI/UX familiar**: Layout de 3 columnas inspirado en freeCodeCamp (sidebar | teoría | editor)

A diferencia de freeCodeCamp (modelo "código primero"), esta plataforma separa explícitamente **unidades teóricas** (sin editor de código) de **laboratorios de práctica** (con Monaco Editor + test suite), permitiendo profundizar en conceptos complejos de bases de datos sin forzar código donde no es necesario.

## Objetivos por Actor

### Estudiante (Usuario Principal)

- **Objetivo 1**: Aprender conceptos de bases de datos (diseño, SQL, normalización, transacciones) con explicaciones profundas y ejemplos prácticos
- **Objetivo 2**: Practicar SQL en un entorno seguro con feedback inmediato (test suite en tiempo real)
- **Objetivo 3**: Validar conocimiento mediante exámenes parciales (cada 4 unidades) y examen final acumulativo
- **Objetivo 4**: Avanzar linealmente sin saltar pasos (progreso bloqueado hasta aprobar evaluaciones)
- **Objetivo 5 (Fase 2)**: Subir material de estudio propio (PDF, DOCX, etc.) y generar cursos personalizados con IA

### Autor de Contenido (Admin)

- **Objetivo 1**: Crear cursos estructurados en JSON (unidades, teoría, quizzes, laboratorios, exámenes)
- **Objetivo 2**: Definir test suites con resultados esperados para cada laboratorio
- **Objetivo 3 (Fase 2)**: Revisar y editar cursos generados por IA antes de publicarlos
- **Objetivo 4**: Gestionar el catálogo de cursos (courses.json como registro maestro)

### Sistema (Automático)

- **Objetivo 1**: Validar esquemas JSON de contenido con Zod para evitar errores de configuración
- **Objetivo 2**: Persistir progreso del usuario en localStorage (try/catch para manejar errores)
- **Objetivo 3**: Ejecutar queries SQL en laboratorios y comparar resultados con expected
- **Objetivo 4 (Fase 2)**: Procesar documentos subidos (PDF, DOCX) y generar contenido estructurado vía LLM

## Alcance del Proyecto

### MVP (Fase 1)

**Incluye:**
- Frontend: Vite + React + TypeScript
- Backend: API separada desde el inicio (preparado para Fase 2)
- Interfaz: Layout de 3 columnas (sidebar de unidades | panel central de teoría | panel derecho con editor/test suite)
- Modo oscuro limpio con tipografía legible
- Dos cursos iniciales: Bases de Datos 1 (MySQL) y Bases de Datos 2 (PostgreSQL + NoSQL)
- Contenido en JSON modular (bd1-mysql.json, bd2-postgres-nosql.json)
- Tipado estricto con TypeScript + Zod
- Tipos de lección:
  - `teorico-quiz`: Explicación profunda en Markdown + quizzes de opción múltiple
  - `laboratorio`: Consignas + datasets + Test Suite (validación de resultados) + Monaco Editor
- Sistema de evaluaciones:
  - Exámenes parciales: Cada 4 unidades, bloquean avance hasta aprobar
  - Examen final: Al finalizar curso, acumulativo
- Persistencia: Progreso en localStorage (clave estructurada envuelta en try/catch)
- Test Suite: Validación de resultados (ejecuta query y compara con expected)

**No incluye (Fase 1):**
- Generación de cursos por IA (Fase 2)
- Upload de material (Fase 2)
- Autenticación de usuarios (progreso es local por usuario)
- Base de datos de usuarios (todo es client-side en Fase 1)
- Sistema de certificaciones PDF (opcional futuro)
- Comunidad/foro (opcional futuro)

### Fase 2 (Generación de Cursos)

**Incluye:**
- Upload de material: PDF, DOCX, TXT, imágenes (OCR)
- Procesamiento de documentos: Parser para extraer texto y estructura
- Generación por IA: LLM para crear estructura, teoría, quizzes, laboratorios, exámenes
- Enriquecimiento automático: Detectar gaps en material y generar contenido adicional
- Validación humana: Revisión y edición de cursos generados antes de publicar
- Backend API: Endpoints para upload, procesamiento, generación
- Storage: Archivos subidos y cursos generados
- LLM API: OpenAI GPT-4, Anthropic Claude, o modelo open-source local

**Dependencias:**
- Servidor backend (Node.js/Express o similar)
- LLM API con tokens pagados
- Storage para archivos (S3, Cloud Storage, o local)

## Fuera de Alcance

### No está planeado en ninguna fase

- **Live coding con instructor**: No hay sesiones en vivo, es aprendizaje autodirigido
- **Gamificación avanzada**: Sin puntos, badges, leaderboards (solo progreso lineal)
- **Materias no técnicas**: El enfoque es educación técnica (bases de datos, luego extensible)
- **Colaboración en tiempo real**: Sin pair programming o colaboración entre estudiantes
- **Integración con instituciones externas**: No hay LMS integrado en MVP (opcional futuro)
- **Multi-tenant**: No hay separación por organización en MVP (opcional futuro)

### Posibles extensiones futuras (no comprometidas)

- Sistema de certificaciones con PDF descargable
- Comunidad/foro por unidad o laboratorio
- Analytics de progreso (dashboard con gráficos)
- Modo offline (PWA)
- Multi-idioma
- Compartir cursos generados (catálogo público)
- Versionado de cursos
- Integración con LMS institucional

## Ubicación del Proyecto

El proyecto se desarrolla en la carpeta `edu-platform/` dentro del workspace actual.

**Estructura:**
```
pagina simulacion freecodecamp/
├── edu-platform/              ← Raíz del proyecto (front + back)
│   ├── frontend/              ← Vite + React + TypeScript
│   ├── backend/               ← API (Express/FastAPI/etc)
│   ├── content/               ← Cursos en JSON (bd1-mysql.json, etc)
│   ├── courses.json           ← Registro maestro del catálogo
│   └── knowledge-base/        ← Esta KB
├── archivos_cursos/           ← Materiales de estudio (fuente)
├── capturas_freecodecamp/     ← Referencias UI
└── discovery/                 ← Análisis de freeCodeCamp
```

**Suposición:** La carpeta `edu-platform/` se creará en el próximo paso de implementación. El contenido actual (AGENTS.md, archivos_cursos, etc.) sirve como input pero el código vivo se escribirá en `edu-platform/`.
