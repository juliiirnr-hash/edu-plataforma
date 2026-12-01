# 07. Flujos Principales

## Flujo 1: Primer Ingreso de Usuario

### Descripción
Usuario accede a la plataforma por primera vez y explora el catálogo de cursos.

### Actores
- Usuario (Estudiante)
- Sistema

### Precondiciones
- Plataforma está en funcionamiento
- `courses.json` existe y es válido
- Frontend cargado correctamente

### Pasos

1. **Usuario navega a la URL de la plataforma**
   - Frontend carga `courses.json`
   - Sistema valida esquema con Zod
   - Si inválido → muestra error y no carga catálogo

2. **Sistema muestra dashboard con catálogo de cursos**
   - Lista todos los cursos de `courses.json`
   - Cada curso muestra: título, descripción, dificultad, horas estimadas
   - Indicador de progreso (vacío, primera vez)

3. **Usuario explora cursos**
   - Puede filtrar por categoría/dificultad
   - Click en curso → navegación a vista de detalle

4. **Usuario selecciona un curso para comenzar**
   - Navega a vista de detalle del curso
   - Ve temario completo (lista de unidades)
   - Click en "Comenzar curso"

5. **Sistema inicializa progreso en localStorage**
   - Crea entrada en `edu_platform_progress` con:
     - `userId: "local-user"`
     - `courses: { "courseId": { startedAt: now, completedUnits: [], currentUnit: "unit-1" } }`
   - Maneja error con try/catch (si localStorage falla → muestra mensaje)

6. **Sistema navega a primera unidad**
   - Carga contenido de `unit-1` desde JSON del curso
   - Muestra layout de 3 columnas

### Postcondiciones
- Progreso inicializado en localStorage
- Usuario en vista de primera unidad
- Curso marcado como "en progreso"

### Diagrama de Secuencia

```
Usuario → Frontend → courses.json → Zod Validation → Dashboard
                                      ↓ (valid)
                                 localStorage (init)
                                      ↓
                                 Vista de unidad
```

## Flujo 2: Completar Unidad Teórica

### Descripción
Usuario lee explicación teórica y responde quiz de opción múltiple.

### Actores
- Usuario (Estudiante)
- Sistema

### Precondiciones
- Usuario está en una unidad de tipo `teorico-quiz`
- Progreso inicializado en localStorage

### Pasos

1. **Sistema renderiza unidad teórica**
   - Panel central: Markdown renderizado con syntax highlighting
   - Panel derecho: Quiz de opción múltiple

2. **Usuario lee explicación**
   - Scrollea por el contenido
   - Lee ejemplos y explicaciones

3. **Usuario responde quiz**
   - Selecciona una opción
   - Click en "Verificar"

4. **Sistema valida respuesta**
   - Compara selección con `correct: true` en JSON
   - Si correcto:
     - Muestra feedback positivo + explicación
     - Marca unidad como completada en localStorage
     - Habilita botón "Siguiente unidad"
   - Si incorrecto:
     - Muestra feedback negativo + explicación
     - Permite reintentar sin penalización

5. **Usuario avanza a siguiente unidad**
   - Click en "Siguiente unidad"
   - Sistema verifica si está bloqueado por examen parcial (RN-02)
   - Si no bloqueado → navega a siguiente unidad
   - Si bloqueado → muestra modal "Rinde examen parcial"

### Postcondiciones
- Unidad marcada como completada en localStorage
- Usuario en siguiente unidad o bloqueado por examen

### Diagrama de Secuencia

```
Usuario → Frontend → Render Markdown + Quiz
Usuario → Frontend → Select Option → Click "Verificar"
Frontend → localStorage → Validate → Update Progress
         ↓ (correct)
Frontend → UI → Show Feedback + Enable Next
```

## Flujo 3: Completar Laboratorio

### Descripción
Usuario escribe query SQL en Monaco Editor y valida contra test suite.

### Actores
- Usuario (Estudiante)
- Sistema

### Precondiciones
- Usuario está en una unidad de tipo `laboratorio`
- Monaco Editor cargado correctamente

### Pasos

1. **Sistema renderiza laboratorio**
   - Panel central: Consigna + dataset (CREATE + INSERT statements)
   - Panel derecho: Monaco Editor + Test Suite (checklist)

2. **Usuario lee consigna y dataset**
   - Analiza esquema de base de datos
   - Lee datos de ejemplo

3. **Usuario escribe query SQL**
   - Escribe en Monaco Editor con syntax highlighting
   - Sistema tiene debounce (500ms) después de cada cambio

4. **Sistema ejecuta query y valida (debounce)**
   - Ejecuta query contra dataset
   - Compara resultado con `expected` en test suite
   - Para cada test item:
     - Si match → marca check verde (✓)
     - Si no match → marca cruz rojo (✗)
   - Actualiza test suite visualmente

5. **Usuario ajusta query si necesario**
   - Si tests fallan → modifica query
   - Sistema re-valida automáticamente (debounce)

6. **Usuario completa laboratorio**
   - Cuando todos tests pasan → sistema muestra "Laboratorio completado"
   - Marca laboratorio como completado en localStorage
   - Habilita botón "Siguiente unidad"

7. **Usuario avanza**
   - Click en "Siguiente unidad"
   - Sistema verifica bloqueo por examen parcial
   - Navega a siguiente unidad o muestra modal de examen

### Postcondiciones
- Laboratorio marcado como completado en localStorage
- Usuario en siguiente unidad o bloqueado por examen

### Diagrama de Secuencia

```
Usuario → Frontend → Render Editor + Test Suite
Usuario → Frontend → Type SQL (debounce 500ms)
Frontend → Execute Query → Compare with Expected
         ↓
Frontend → Update Test Suite (green/red checks)
         ↓ (all green)
Frontend → localStorage → Mark Complete
```

## Flujo 4: Rendir Examen Parcial

### Descripción
Usuario completa 4 unidades y debe rendir examen parcial para desbloquear avance.

### Actores
- Usuario (Estudiante)
- Sistema

### Precondiciones
- Usuario completó unidad 4, 8, 12, etc.
- Examen parcial definido en JSON del curso

### Pasos

1. **Sistema detecta bloqueo por examen parcial**
   - Usuario intenta avanzar a unidad 5
   - Sistema verifica `RN-02` (bloqueo por examen)
   - Si `exams.partial-1.passed !== true` → muestra modal

2. **Modal: "Completa el examen parcial para continuar"**
   - Usuario hace click en "Comenzar examen"
   - Sistema navega a vista de examen parcial

3. **Sistema renderiza examen parcial**
   - Muestra preguntas (quizzes + laboratorio integrador)
   - Muestra tiempo límite (si configurado)
   - NO muestra feedback de respuestas aún

4. **Usuario responde preguntas**
   - Para quizzes: selecciona opciones
   - Para laboratorio: escribe query SQL
   - Puede cambiar respuestas antes de enviar

5. **Usuario envía examen**
   - Click en "Enviar examen"
   - Sistema calcula puntaje:
     - Quizzes: compara selección con `correct`
     - Laboratorio: ejecuta query y compara con `expected`
   - `score = (correctCount / totalCount) * 100`

6. **Sistema muestra resultados**
   - Puntaje total (ej. 85/100)
   - Lista de preguntas con indicador correcto/incorrecto
   - Explicación de respuestas incorrectas
   - Si `score >= 70` → "¡Aprobado! Puedes continuar"
   - Si `score < 70` → "No aprobado. Puedes reintentar"

7. **Sistema guarda intento en localStorage**
   - `exams.partial-1: { attemptedAt: now, score: 85, passed: true }`

8. **Usuario avanza**
   - Si aprobado → botón "Continuar" habilitado
   - Si no aprobado → botón "Reintentar"
   - Al continuar → navega a siguiente unidad

### Postcondiciones
- Intento de examen guardado en localStorage
- Si aprobado → siguientes unidades desbloqueadas
- Si no aprobado → sigue bloqueado

### Diagrama de Secuencia

```
Usuario → Frontend → Try Advance → Check Block (RN-02)
         ↓ (blocked)
Frontend → UI → Show Modal "Take Exam"
Usuario → Frontend → Start Exam
Frontend → Render Questions (no feedback)
Usuario → Frontend → Answer All Questions
Usuario → Frontend → Submit Exam
Frontend → Calculate Score → Save to localStorage
Frontend → UI → Show Results + Pass/Fail
```

## Flujo 5: Rendir Examen Final

### Descripción
Usuario completa todas las unidades y rinde examen final acumulativo.

### Actores
- Usuario (Estudiante)
- Sistema

### Precondiciones
- Usuario completó todas las unidades del curso
- Examen final definido en JSON del curso

### Pasos

1. **Sistema detecta que todas las unidades están completadas**
   - Usuario navega a última unidad
   - Sistema verifica `completedUnits.length === units.length`
   - Muestra botón "Rendir examen final"

2. **Usuario inicia examen final**
   - Click en "Rendir examen final"
   - Sistema navega a vista de examen final

3. **Sistema renderiza examen final**
   - Mismo flujo que examen parcial
   - Preguntas representativas de todo el curso

4. **Usuario responde y envía**
   - Mismo flujo que examen parcial

5. **Sistema muestra resultados**
   - Si aprueba:
     - Mensaje de felicitación
     - Marca curso como completado en localStorage
     - (Opcional) Muestra badge/certificado
   - Si no aprueba:
     - Permite reintentar

6. **Sistema guarda en localStorage**
   - `finalExam: { attemptedAt: now, score: 85, passed: true }`
   - `completedAt: now`

### Postcondiciones
- Curso marcado como completado en localStorage
- Usuario puede explorar otros cursos

### Diagrama de Secuencia

```
Igual a Flujo 4, pero:
- Se activa al completar TODAS las unidades
- Al aprobar → curso marcado como "completed"
```

## Flujo 6: Generación de Curso (Fase 2)

### Descripción
Usuario sube material y el sistema genera un curso automáticamente.

### Actores
- Usuario
- Sistema
- LLM API
- Storage

### Precondiciones
- Usuario autenticado (Fase 2)
- Backend en funcionamiento
- LLM API configurada

### Pasos

1. **Usuario sube material**
   - Navega a "Crear curso desde material"
   - Selecciona archivo (PDF/DOCX/TXT)
   - Click en "Subir"
   - Frontend envía `multipart/form-data` a `/api/upload`

2. **Backend recibe y guarda archivo**
   - Valida mime type y tamaño (RN-13)
   - Guarda en Storage (S3 o local)
   - Crea registro en tabla `uploads` con status `uploaded`
   - Retorna `uploadId` al frontend

3. **Usuario solicita generación**
   - Click en "Generar curso"
   - Frontend envía `POST /api/generate-course` con `uploadId`

4. **Backend procesa material**
   - Lee archivo de Storage
   - Parser extrae texto (PDF/DOCX/TXT)
   - Llama a LLM con prompt estructurado:
     - "Analiza este material y genera: unidades, teoría, quizzes, laboratorios, exámenes"
     - "Si el material está incompleto, enriquece automáticamente"

5. **LLM genera contenido**
   - Analiza material
   - Detecta gaps (RN-14)
   - Genera estructura completa
   - Retorna JSON con curso generado

6. **Backend guarda curso generado**
   - Valida JSON con Zod
   - Crea registro en `courses` con status `draft`
   - Crea registros en `units`, `exams`
   - Crea registro en `generated_courses` con metadata (tokens, tiempo)
   - Actualiza `uploads.status` a `completed`

7. **Frontend notifica usuario**
   - Polling o WebSocket para detectar cuando termina
   - Muestra "Curso generado exitosamente"
   - Navega a vista de edición del curso

8. **Usuario revisa y edita**
   - Vista de edición con preview
   - Puede modificar: unidades, teoría, quizzes, laboratorios, exámenes
   - Click en "Guardar cambios"

9. **Usuario publica curso**
   - Click en "Publicar curso"
   - Frontend envía `POST /api/publish-course`
   - Backend cambia `courses.status` a `published`
   - Curso aparece en catálogo público

### Postcondiciones
- Curso generado y publicado
- Aparece en catálogo público
- Otros usuarios pueden tomarlo

### Diagrama de Secuencia

```
Usuario → Frontend → Upload File
Frontend → Backend → /api/upload
Backend → Storage → Save File
Backend → DB → Create upload record
Backend → Frontend → Return uploadId

Usuario → Frontend → Click "Generate"
Frontend → Backend → /api/generate-course
Backend → Parser → Extract Text
Backend → LLM API → Generate Course
LLM → Backend → Return JSON
Backend → Zod → Validate
Backend → DB → Create course/units/exams (draft)
Backend → Frontend → Notify done

Usuario → Frontend → Review & Edit
Usuario → Frontend → Click "Publish"
Frontend → Backend → /api/publish-course
Backend → DB → Update status to published
```

## Flujo 7: Validación de Curso (Autor)

### Descripción
Autor valida que un curso cumpla con el esquema antes de publicarlo.

### Actores
- Autor
- Sistema

### Precondiciones
- Curso creado en JSON
- Archivo guardado en `content/`

### Pasos

1. **Autor ejecuta comando de validación**
   - `npm run validate:course bd1-mysql`
   - Frontend lee archivo JSON

2. **Sistema valida con Zod**
   - Parsea JSON
   - Valida contra `CourseSchema`
   - Valida cada unidad contra `UnitSchema`
   - Valida exámenes contra `ExamSchema`

3. **Sistema muestra resultado**
   - Si válido: "✓ Curso válido"
   - Si inválido: "✗ Curso inválido" + lista de errores específicos
     - Ej: "Unit 5: missing field 'content'"
     - Ej: "Exam final: question 3 has no correct option"

4. **Autor corrige si necesario**
   - Edita archivo JSON
   - Re-ejecuta validación
   - Repite hasta que sea válido

### Postcondiciones
- Curso validado
- Listo para agregar a `courses.json`

### Diagrama de Secuencia

```
Autor → Terminal → npm run validate:course <id>
Frontend → Read JSON → Zod Validation
         ↓ (valid)
Frontend → Console → "✓ Course valid"
         ↓ (invalid)
Frontend → Console → "✗ Course invalid" + errors
```

## Manejo de Errores

### localStorage falla
- **Detección:** try/catch en `saveProgress`/`loadProgress`
- **Acción:** Mostrar mensaje al usuario + loggear error
- **Recuperación:** Usuario debe habilitar localStorage o usar otro navegador

### Validación JSON falla
- **Detección:** Zod validation al cargar curso
- **Acción:** Mostrar error específico + no cargar curso
- **Recuperación:** Autor corrige JSON

### Upload falla (Fase 2)
- **Detección:** Error en `/api/upload`
- **Acción:** Mostrar mensaje "Error al subir archivo"
- **Recuperación:** Usuario re-intenta

### LLM falla (Fase 2)
- **Detección:** Error en llamada a LLM API
- **Acción:** Mostrar mensaje "Error al generar curso"
- **Recuperación:** Usuario re-intenta o contacta soporte

### Test suite falla
- **Detección:** Resultado no coincide con expected
- **Acción:** Mostrar diferencia en UI
- **Recuperación:** Usuario ajusta query
