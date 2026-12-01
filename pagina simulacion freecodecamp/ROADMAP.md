# Roadmap - Plataforma Educativa (freeCodeCamp clone)

## Overview

Este roadmap define la implementación de una plataforma educativa interactiva tipo freeCodeCamp especializada en materias teóricas complejas (empezando con Bases de Datos 1 y 2). El proyecto sigue un modelo pedagógico híbrido: teoría profunda + práctica + evaluaciones integradoras.

**Stack Tecnológico:**
- Frontend: Vite + React + TypeScript
- Backend: Express/FastAPI (por definir, preparado para Fase 2)
- Base de datos: PostgreSQL (Fase 2)
- Validación: Zod
- Editor: Monaco Editor
- Persistencia MVP: localStorage

## Restricciones de Usuario (CRITICAL)

Este roadmap respeta estrictamente las siguientes restricciones:

1. **Modelo de lección híbrido obligatorio:**
   - `teorico-quiz`: Teoría profunda en Markdown + quizzes interactivos (SIN editor de código)
   - `laboratorio`: Práctica con test suite + Monaco Editor

2. **Hitos de evaluación obligatorios:**
   - Exámenes parciales cada 4 unidades (bloquean progreso hasta aprobar)
   - Examen final integrador (bloquea finalización del curso)

3. **Contenido real basado en archivos:**
   - Los temas y estructura deben basarse en `archivos_cursos/curso-basededatos1/` y `curso-basededatos2/`
   - Enriquecer con investigación adicional si es necesario

4. **Interfaz visual obligatoria:**
   - Layout de 3 columnas inspirado en freeCodeCamp
   - Izquierda: Sidebar de navegación/unidades
   - Centro: Panel de teoría/instrucciones (Markdown)
   - Derecha: Panel de práctica o quizzes con test suite
   - Modo oscuro, tipografía limpia

## Fases de Implementación

### Fase 1: Foundation & Structure
**Objetivo:** Establecer la base del proyecto y layout básico

#### 1.1 Setup del Proyecto
- [ ] Crear estructura de carpetas `edu-platform/`
- [ ] Inicializar frontend: `npm create vite@latest frontend -- --template react-ts`
- [ ] Configurar TypeScript strict mode
- [ ] Instalar dependencias base:
  - `react`, `react-dom`, `react-router-dom`
  - `zod` para validación
  - `monaco-editor` y `@monaco-editor/react`
  - `react-markdown` para renderizado de Markdown
  - `lucide-react` o similar para iconos

#### 1.2 Backend Foundation (preparado para Fase 2)
- [ ] Crear carpeta `backend/`
- [ ] Decidir framework: Express (Node.js) vs FastAPI (Python)
- [ ] Inicializar proyecto backend con TypeScript
- [ ] Configurar estructura básica (controllers, services, repositories)
- [ ] Configurar Express/FastAPI con CORS habilitado
- [ ] Crear endpoint de health check: `GET /api/health`

#### 1.3 Layout de 3 Columnas (UI)
- [ ] Crear componente `AppLayout.tsx` con grid de 3 columnas
- [ ] Implementar `Sidebar.tsx` para navegación de unidades
- [ ] Implementar `TheoryPanel.tsx` para panel central (Markdown)
- [ ] Implementar `EditorPanel.tsx` para panel derecho (Monaco Editor o quizzes)
- [ ] Configurar modo oscuro global (CSS variables)
- [ ] Asegurar tipografía legible para lectura extensa (line-height, font-size)
- [ ] Responsive design: collapse sidebar en móviles

#### 1.4 Routing Básico
- [ ] Configurar React Router
- [ ] Crear rutas:
  - `/` - Dashboard de cursos
  - `/course/:id` - Vista de curso
  - `/course/:id/unit/:unitId` - Vista de unidad
- [ ] Crear componentes placeholder para cada ruta

**Entregable Fase 1:** Estructura del proyecto lista con layout de 3 columnas funcional y modo oscuro aplicado.

---

### Fase 2: Content Infrastructure
**Objetivo:** Definir esquemas de datos, validación y carga de contenido

#### 2.1 JSON Schemas para Contenido
- [ ] Definir esquema `CourseSchema` con Zod:
  ```typescript
  {
    id: string
    title: string
    description: string
    language: string // "es"
    units: Unit[]
    partialExams: PartialExam[]
    finalExam: FinalExam
  }
  ```

#### 2.2 Unit Schema
- [ ] Definir esquema `UnitSchema` con Zod:
  ```typescript
  {
    id: string
    title: string
    type: "teorico-quiz" | "laboratorio"
    content: string // Markdown
    lessons: Lesson[]
  }
  ```

#### 2.3 Lesson Schema
- [ ] Definir esquema `LessonSchema` con Zod:
  - Para `teorico-quiz`: quizzes de opción múltiple
  - Para `laboratorio`: consignas, datasets, test suite

#### 2.4 Exam Schemas
- [ ] Definir `PartialExamSchema`:
  ```typescript
  {
    id: string
    title: string
    unitsCovered: string[] // IDs de unidades que cubre
    questions: ExamQuestion[]
    passingScore: number // ej. 70%
  }
  ```

- [ ] Definir `FinalExamSchema`:
  ```typescript
  {
    id: string
    title: string
    questions: ExamQuestion[]
    passingScore: number
  }
  ```

#### 2.5 Course Registry
- [ ] Crear `courses.json` como registro maestro:
  ```json
  {
    "courses": [
      {
        "id": "bd1-mysql",
        "title": "Bases de Datos 1 - MySQL",
        "path": "./content/bd1-mysql.json"
      },
      {
        "id": "bd2-postgres-nosql",
        "title": "Bases de Datos 2 - PostgreSQL + NoSQL",
        "path": "./content/bd2-postgres-nosql.json"
      }
    ]
  }
  ```

#### 2.6 Content Loader
- [ ] Crear servicio `contentService.ts`:
  - `loadCourses()` - Lee courses.json
  - `loadCourse(id)` - Carga y valida curso con Zod
  - `loadUnit(courseId, unitId)` - Carga unidad específica
- [ ] Validar todo contenido con Zod al cargar
- [ ] Manejar errores de validación con mensajes claros

#### 2.7 Progress Schema
- [ ] Definir `ProgressSchema` con Zod:
  ```typescript
  {
    userId: string // UUID generado localmente
    courseId: string
    completedUnits: string[]
    completedPartialExams: string[]
    completedFinalExam: boolean
    currentUnit: string
    lastAccessed: timestamp
  }
  ```

#### 2.8 localStorage Wrapper
- [ ] Crear `utils/storage.ts`:
  - `saveProgress(userId, courseId, progress)` con try/catch
  - `loadProgress(userId, courseId)` con try/catch
  - `generateUserId()` - Crea UUID si no existe
  - Manejar quota exceeded errors

**Entregable Fase 2:** Schemas Zod definidos, content loader funcional, persistencia en localStorage implementada.

---

### Fase 3: Core Pedagogical Features
**Objetivo:** Implementar componentes para teoría, quizzes y laboratorios

#### 3.1 Theory Panel (Markdown Rendering)
- [ ] Implementar `TheoryPanel.tsx`:
  - Renderizar Markdown con `react-markdown`
  - Sanitizar HTML para prevenir XSS
  - Soportar código con syntax highlighting (prism.js o similar)
  - Soportar tablas, listas, imágenes
  - Scroll independiente en panel central

#### 3.2 Quiz Component (teorico-quiz)
- [ ] Implementar `QuizComponent.tsx`:
  - Renderizar preguntas de opción múltiple
  - Selección de respuesta (radio buttons)
  - Botón "Verificar respuesta"
  - Feedback inmediato (correcto/incorrecto con explicación)
  - Mostrar progreso del quiz (ej. "3/10 preguntas")
  - Bloquear avance hasta completar todas las preguntas correctamente

#### 3.3 Lab Component (laboratorio)
- [ ] Implementar `LabComponent.tsx`:
  - Integrar Monaco Editor en panel derecho
  - Configurar sintaxis SQL
  - Mostrar consigna en panel central
  - Mostrar dataset de ejemplo (tabla schema + datos)
  - Implementar Test Suite visual:
    - Lista de tests (checklist)
    - Tests se marcan en verde (pasó) o rojo (falló) en tiempo real
    - Ejecutar tests al escribir o al botón "Ejecutar"
  - Simular salida de consola (resultados de query)

#### 3.4 Test Suite Engine
- [ ] Implementar `testSuiteEngine.ts`:
  - Función `executeQuery(sql, dataset)` - Ejecuta SQL sobre dataset simulado
  - Función `validateResult(result, expected)` - Compara resultados
  - Soportar validación flexible (orden de columnas no crítico)
  - Manejar errores de sintaxis SQL con mensajes claros

#### 3.5 Progress Tracking
- [ ] Implementar hook `useProgress.ts`:
  - Estado local de progreso del curso actual
  - Función `completeUnit(unitId)` - Marca unidad como completada
  - Función `updateCurrentUnit(unitId)` - Actualiza unidad actual
  - Auto-guardado en localStorage
  - Verificar bloqueos (no puede avanzar sin completar anterior)

#### 3.6 Sidebar Navigation
- [ ] Mejorar `Sidebar.tsx`:
  - Mostrar lista de unidades del curso
  - Indicador visual de progreso (checkmark para completadas)
  - Bloquear visualmente unidades futuras (opacity + lock icon)
  - Navegación a unidades disponibles
  - Mostrar posición actual (highlight)

**Entregable Fase 3:** Componentes de teoría, quizzes y laboratorios funcionales con test suite en tiempo real.

---

### Fase 4: Evaluation System
**Objetivo:** Implementar exámenes parciales, final y bloqueo de progreso

#### 4.1 Partial Exam Component
- [ ] Implementar `PartialExamComponent.tsx`:
  - Mostrar título y unidades cubiertas
  - Renderizar preguntas (mix de quizzes y problemas de SQL)
  - Timer opcional (decidir con usuario)
  - Validar respuestas al final (no en tiempo real durante examen)
  - Mostrar puntaje y feedback al finalizar
  - Botón "Reintentar" si no aprobó
  - Bloquear avance a siguientes unidades hasta aprobar

#### 4.2 Final Exam Component
- [ ] Implementar `FinalExamComponent.tsx`:
  - Similar a PartialExam pero acumulativo (todas las unidades)
  - Puntaje de aprobación más alto (ej. 80% vs 70%)
  - Certificación al aprobar (opcional: generar PDF)
  - Bloquear finalización del curso hasta aprobar

#### 4.3 Exam Logic Service
- [ ] Implementar `examService.ts`:
  - `loadPartialExam(courseId, examId)` - Carga examen parcial
  - `loadFinalExam(courseId)` - Carga examen final
  - `validateExam(answers, exam)` - Valida respuestas y calcula puntaje
  - `checkExamPassed(score, passingScore)` - Retorna boolean

#### 4.4 Progress Blocking Logic
- [ ] Implementar lógica de bloqueo en `useProgress.ts`:
  - `canAccessUnit(unitId)` - Verifica si usuario puede acceder
  - Regla: Solo puede acceder a unidad N si completó 1..N-1
  - Regla: No puede pasar unidad 4 sin aprobar examen parcial 1
  - Regla: No puede pasar unidad 8 sin aprobar examen parcial 2
  - Regla: No puede finalizar curso sin aprobar examen final
  - Mostrar mensaje de bloqueo al intentar avanzar

#### 4.5 Exam Trigger Logic
- [ ] Implementar detección de trigger de examen:
  - Al completar unidad 4 → Mostrar modal "Debes aprobar Examen Parcial 1"
  - Al completar unidad 8 → Mostrar modal "Debes aprobar Examen Parcial 2"
  - Al completar última unidad → Mostrar modal "Debes aprobar Examen Final"
  - Navegación automática a vista de examen

**Entregable Fase 4:** Sistema de evaluaciones completo con bloqueo de progreso funcional.

---

### Fase 5: Real Content Integration
**Objetivo:** Procesar archivos de `archivos_cursos/` en JSON de cursos

#### 5.1 Analyze Course Materials
- [ ] Revisar `archivos_cursos/curso-basededatos1/`:
  - Leer PDFs y documentos para extraer estructura temática
  - Identificar temas principales (introducción, SQL, joins, subconsultas, etc.)
  - Determinar granularidad de unidades (8-12 unidades?)
  - Extraer ejemplos prácticos para enriquecer teoría

#### 5.2 Define Course Structure (BD1)
- [ ] Definir estructura de Bases de Datos 1:
  - Unidad 1: Introducción a bases de datos
  - Unidad 2: Modelo entidad-relación
  - Unidad 3: Normalización
  - Unidad 4: Fundamentos SQL (SELECT, WHERE) → EXAMEN PARCIAL 1
  - Unidad 5: JOINs y UNION
  - Unidad 6: Subconsultas
  - Unidad 7: Funciones (agregación, strings, fechas)
  - Unidad 8: Transacciones y concurrencia → EXAMEN PARCIAL 2
  - Unidad 9: Administración (usuarios, permisos)
  - Unidad 10: Seguridad y backup → EXAMEN FINAL

#### 5.3 Create Content for BD1
- [ ] Crear `content/bd1-mysql.json`:
  - Escribir teoría profunda en Markdown para cada unidad
  - Basarse en archivos de `archivos_cursos/curso-basededatos1/`
  - Enriquecer con ejemplos prácticos si el material es breve
  - Crear quizzes para unidades `teorico-quiz`
  - Crear laboratorios con datasets y test suite para unidades `laboratorio`
  - Definir exámenes parciales (unidades 4 y 8)
  - Definir examen final (acumulativo)

#### 5.4 Define Course Structure (BD2)
- [ ] Revisar `archivos_cursos/curso-basededatos2/`:
  - Extraer estructura temática
  - Determinar unidades (PostgreSQL avanzado + NoSQL)
  - Identificar temas específicos (ej. stored procedures, triggers, MongoDB, etc.)

#### 5.5 Create Content for BD2
- [ ] Crear `content/bd2-postgres-nosql.json`:
  - Escribir teoría profunda en Markdown
  - Crear quizzes y laboratorios
  - Definir exámenes parciales y final

#### 5.6 Content Validation
- [ ] Validar ambos JSON con Zod schemas
- [ ] Verificar que todos los enlaces internos funcionan
- [ ] Verificar que test suites tienen expected results correctos
- [ ] Probar carga de cursos en la aplicación

**Entregable Fase 5:** Dos cursos completos (BD1 y BD2) en JSON con contenido real basado en archivos de estudio.

---

### Fase 6: Backend Foundation (Preparado para Fase 2)
**Objetivo:** Preparar backend para Fase 2 (generación de cursos)

#### 6.1 Database Schema Design
- [ ] Diseñar schema de base de datos para Fase 2:
  - `users` - Usuarios (Fase 2 con auth)
  - `courses` - Cursos (pre-definidos y generados)
  - `progress` - Progreso de usuarios
  - `uploads` - Archivos subidos por usuarios
  - `generated_courses` - Cursos generados por IA

#### 6.2 Prisma Setup
- [ ] Instalar Prisma ORM
- [ ] Configurar `prisma/schema.prisma`
- [ ] Crear migraciones iniciales
- [ ] Configurar PostgreSQL (local o Docker)

#### 6.3 API Endpoints (Placeholder para MVP)
- [ ] Crear endpoints básicos (pueden ser mock en MVP):
  - `GET /api/courses` - Listar cursos
  - `GET /api/courses/:id` - Obtener curso
  - `POST /api/progress` - Guardar progreso (Fase 2)
  - `GET /api/progress/:userId/:courseId` - Obtener progreso (Fase 2)

#### 6.4 File Upload Preparation
- [ ] Configurar middleware de upload (multer o similar)
- [ ] Crear endpoint `POST /api/upload` (placeholder para Fase 2)
- [ ] Validar tipos de archivo (PDF, DOCX, TXT)
- [ ] Validar tamaño máximo (ej. 10MB)

#### 6.5 LLM Integration Preparation
- [ ] Crear servicio `llmService.ts` (placeholder)
- [ ] Configurar variables de entorno para API keys
- [ ] Crear prompt templates para generación de cursos
- [ ] Diseñar estructura de respuesta esperada de LLM

**Entregable Fase 6:** Backend preparado con schema de base de datos y endpoints placeholder para Fase 2.

---

### Fase 7: Polish & Testing
**Objetivo:** Pulir UI, testing y preparación para producción

#### 7.1 UI Polish
- [ ] Mejorar transiciones y animaciones
- [ ] Optimizar loading states
- [ ] Mejorar mensajes de error
- [ ] Agregar tooltips de ayuda
- [ ] Mejorar accesibilidad (ARIA labels, keyboard navigation)

#### 7.2 Error Handling
- [ ] Implementar Error Boundary para React
- [ ] Manejar errores de carga de contenido con mensajes amigables
- [ ] Manejar errores de localStorage con fallback
- [ ] Logging de errores para debugging

#### 7.3 Performance Optimization
- [ ] Implementar code splitting con React.lazy
- [ ] Optimizar bundle size
- [ ] Lazy load de Monaco Editor
- [ ] Implementar memoización donde sea necesario

#### 7.4 Testing
- [ ] Escribir tests unitarios para hooks personalizados
- [ ] Escribir tests de integración para servicios
- [ ] Test manual de flujo completo de usuario
- [ ] Test de validación de JSON schemas
- [ ] Test de persistencia en localStorage

#### 7.5 Documentation
- [ ] Crear README.md en `edu-platform/`
- [ ] Documentar cómo agregar nuevos cursos
- [ ] Documentar estructura de JSON
- [ ] Documentar cómo ejecutar el proyecto

**Entregable Fase 7:** MVP pulido, testeado y documentado listo para uso.

---

## Fase 2: Generación de Cursos (Futuro)

Esta fase NO está incluida en el MVP actual, pero el roadmap prepara la arquitectura para ella.

### F2.1 Document Processing
- [ ] Implementar parser de PDF (pdf-parse o similar)
- [ ] Implementar parser de DOCX (mammoth)
- [ ] Implementar OCR para imágenes (tesseract.js)
- [ ] Extraer texto y estructura de documentos

### F2.2 LLM Integration
- [ ] Integrar con OpenAI GPT-4 o Anthropic Claude
- [ ] Diseñar prompts para generación de:
  - Estructura de unidades
  - Teoría en Markdown
  - Quizzes de opción múltiple
  - Laboratorios con datasets
  - Exámenes parciales y finales
- [ ] Implementar enriquecimiento automático de contenido incompleto

### F2.3 Course Generation Workflow
- [ ] Endpoint `POST /api/generate-course`
- [ ] Cola de procesamiento para tareas pesadas
- [ ] Validación humana antes de publicar
- [ ] Editor de cursos generado

### F2.4 Authentication & Authorization
- [ ] Implementar JWT authentication
- [ ] Sistema de usuarios y roles
- [ ] Protección de endpoints
- [ ] Persistencia de progreso en base de datos

---

## Decisiones Pendientes (requieren input del usuario)

1. **Framework de estilos:** CSS Modules vs Tailwind CSS?
2. **State management:** React Context API vs Zustand?
3. **Backend framework:** Express (Node.js) vs FastAPI (Python)?
4. **Validación de SQL:** Estricta (sintaxis exacta) vs Flexible (solo resultados)?
5. **Timer en exámenes:** Con límite de tiempo vs Sin límite?
6. **Reintentos de exámenes:** Ilimitados vs Cooldown?
7. **Número de unidades por curso:** 8, 10, o 12?
8. **Preguntas por examen:** 10-20 (parcial) vs 30-40 (final)?

---

## Timeline Estimado

- **Fase 1:** 2-3 días
- **Fase 2:** 2-3 días
- **Fase 3:** 5-7 días
- **Fase 4:** 3-4 días
- **Fase 5:** 7-10 días (depende de volumen de contenido)
- **Fase 6:** 2-3 días
- **Fase 7:** 3-4 días

**Total MVP:** ~24-34 días (1-1.5 meses)

---

## Prioridades de Implementación

Este roadmap respeta estrictamente el orden de prioridades definido por el usuario:

1. ✅ Foundation & structure (Fase 1)
2. ✅ Content infrastructure (Fase 2)
3. ✅ Core pedagogical features (Fase 3)
4. ✅ Evaluation system (Fase 4)
5. ✅ Real content integration (Fase 5)
6. ✅ Backend foundation (Fase 6)
7. ✅ Polish & testing (Fase 7)

---

## Referencias

- **Knowledge Base:** `knowledge-base/` (10 archivos canónicos)
- **Discovery:** `discovery/discovery.md` (análisis de freeCodeCamp)
- **Materiales de estudio:** `archivos_cursos/curso-basededatos1/` y `curso-basededatos2/`
- **Referencias UI:** `docs/ui-references/` (capturas de freeCodeCamp)
- **AGENTS.md:** Guía para agentes de desarrollo

---

## Fecha de Creación

2026-10-06

---

## Versión

1.0 - Roadmap inicial basado en Knowledge Base, Discovery y restricciones de usuario
