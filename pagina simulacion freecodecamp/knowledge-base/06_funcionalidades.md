# 06. Funcionalidades

## Épicas y Historias de Usuario

### Épica 1: Navegación y Descubrimiento de Cursos

#### HU-1.1: Ver Catálogo de Cursos
**Como** estudiante
**Quiero** ver un listado de cursos disponibles
**Para** elegir qué curso comenzar

**Criterios de aceptación:**
- [ ] Dashboard muestra todos los cursos de `courses.json`
- [ ] Cada curso muestra: título, descripción, dificultad, horas estimadas
- [ ] Filtros por categoría y dificultad
- [ ] Indicador visual de progreso si el curso ya fue iniciado
- [ ] Click en curso → navegación a vista de detalle

**Prioridad:** Alta (MVP)

#### HU-1.2: Ver Detalle de Curso
**Como** estudiante
**Quiero** ver el temario completo de un curso
**Para** saber qué voy a aprender

**Criterios de aceptación:**
- [ ] Vista de detalle muestra: título, descripción, autor, lista de unidades
- [ ] Cada unidad muestra: título, tipo (teorico-quiz/laboratorio), orden
- [ ] Indicador de unidades completadas si el curso ya fue iniciado
- [ ] Botón "Comenzar curso" o "Continuar"
- [ ] Preview de las primeras 2 unidades (sin acceso completo)

**Prioridad:** Alta (MVP)

### Épica 2: Aprendizaje Interactivo

#### HU-2.1: Completar Unidad Teórica
**Como** estudiante
**Quiero** leer explicaciones teóricas y responder quizzes
**Para** aprender conceptos de bases de datos

**Criterios de aceptación:**
- [ ] Panel central muestra Markdown renderizado con sintaxis SQL resaltada
- [ ] Panel derecho muestra quiz de opción múltiple
- [ ] Quiz tiene 2-4 opciones con botones de selección
- [ ] Al seleccionar opción → feedback inmediato (correcto/incorrecto + explicación)
- [ ] Si correcto → marca unidad como completada
- [ ] Si incorrecto → permite reintentar
- [ ] Progreso se guarda en localStorage

**Prioridad:** Alta (MVP)

#### HU-2.2: Completar Laboratorio
**Como** estudiante
**Quiero** escribir queries SQL y ver si funcionan
**Para** practicar con ejemplos reales

**Criterios de aceptación:**
- [ ] Panel derecho muestra Monaco Editor con sintaxis SQL
- [ ] Consigna y dataset se muestran en panel central
- [ ] Test suite se muestra como checklist debajo del editor
- [ ] Al escribir query (debounce 500ms) → tests se marcan verde/rojo en tiempo real
- [ ] Si todos tests pasan → marca laboratorio como completado
- [ ] Si algún test falla → muestra diferencia entre resultado y expected
- [ ] Botón "Ejecutar" para ejecutar query manualmente
- [ ] Consola de salida muestra resultado de la query

**Prioridad:** Alta (MVP)

#### HU-2.3: Ver Explicación Detallada
**Como** estudiante
**Quiero** ver explicaciones profundas con ejemplos
**Para** entender conceptos complejos

**Criterios de aceptación:**
- [ ] Markdown soporta: headings, lists, code blocks, tables, bold/italic
- [ ] Code blocks con syntax highlighting para SQL
- [ ] Diagramas ERD (opcional, via mermaid o imágenes)
- [ ] Ejemplos prácticos con datos de muestra
- [ ] Tips y warnings destacados visualmente

**Prioridad:** Media (MVP)

### Épica 3: Evaluaciones

#### HU-3.1: Rendir Examen Parcial
**Como** estudiante
**Quiero** rendir un examen parcial al completar 4 unidades
**Para** validar mi comprensión antes de avanzar

**Criterios de aceptación:**
- [ ] Al completar unidad 4 → modal "Completa el examen parcial para continuar"
- [ ] Examen incluye quizzes de las 4 unidades + 1 laboratorio integrador
- [ ] Tiempo límite (opcional, configurable)
- [ ] Mientras responde → no muestra feedback de respuestas
- [ ] Al finalizar → muestra puntaje total + respuestas correctas/incorrectas
- [ ] Si aprueba (≥70%) → desbloquea siguientes unidades
- [ ] Si no aprueba → permite reintentar sin límite
- [ ] Progreso del examen se guarda en localStorage

**Prioridad:** Alta (MVP)

#### HU-3.2: Rendir Examen Final
**Como** estudiante
**Quiero** rendir un examen final acumulativo
**Para** obtener certificación del curso

**Criterios de aceptación:**
- [ ] Examen final disponible solo después de completar todas las unidades
- [ ] Incluye preguntas representativas de todo el curso
- [ ] Mismo flujo que examen parcial (sin feedback hasta el final)
- [ ] Si aprueba → marca curso como completado
- [ ] Muestra mensaje de felicitación + (opcional) badge/certificado
- [ ] Progreso se guarda en localStorage

**Prioridad:** Alta (MVP)

### Épica 4: Gestión de Progreso

#### HU-4.1: Ver Mi Progreso
**Como** estudiante
**Quiero** ver qué cursos he completado y en qué unidades estoy
**Para** saber qué me falta hacer

**Criterios de aceptación:**
- [ ] Dashboard muestra lista de cursos con barra de progreso
- [ ] Cada curso muestra: % completado, unidades completadas/total
- [ ] Indicador visual de curso completado (check verde)
- [ ] Click en curso → navegación a última unidad no completada
- [ ] Progreso persiste entre sesiones (localStorage)

**Prioridad:** Alta (MVP)

#### HU-4.2: Resetear Progreso
**Como** estudiante
**Quiero** resetear el progreso de un curso
**Para** volver a empezarlo desde cero

**Criterios de aceptación:**
- [ ] Botón "Resetear progreso" en vista de detalle de curso
- [ ] Confirmación modal "¿Estás seguro? Se perderá todo el progreso"
- [ ] Al confirmar → borra progreso del curso de localStorage
- [ ] Curso vuelve a estado "no iniciado"

**Prioridad:** Baja (MVP)

### Épica 5: Gestión de Contenido (Autor)

#### HU-5.1: Crear Nuevo Curso
**Como** autor de contenido
**Quiero** crear un nuevo curso en JSON
**Para** agregarlo al catálogo

**Criterios de aceptación:**
- [ ] (MVP) Crear archivo JSON manualmente siguiendo esquema
- [ ] (Fase 2) Formulario UI para crear curso
- [ ] Validación de esquema con Zod antes de guardar
- [ ] Agregar entrada a `courses.json`
- [ ] Curso aparece en catálogo

**Prioridad:** Media (MVP - manual, Fase 2 - UI)

#### HU-5.2: Editar Curso Existente
**Como** autor de contenido
**Quiero** editar un curso existente
**Para** corregir errores o agregar contenido

**Criterios de aceptación:**
- [ ] (MVP) Editar archivo JSON manualmente
- [ ] (Fase 2) UI para editar unidades, quizzes, laboratorios
- [ ] Validación de esquema al guardar
- [ ] Cambios se reflejan inmediatamente en catálogo

**Prioridad:** Media (MVP - manual, Fase 2 - UI)

#### HU-5.3: Validar Curso
**Como** autor de contenido
**Quiero** validar que un curso cumpla con el esquema
**Para** evitar errores en producción

**Criterios de aceptación:**
- [ ] Comando `npm run validate:course <id>` que valida JSON contra Zod
- [ ] Muestra errores específicos (ej. "Unit 5: missing field 'content'")
- [ ] Si válido → mensaje "Curso válido"

**Prioridad:** Alta (MVP)

### Épica 6: Generación de Cursos (Fase 2)

#### HU-6.1: Subir Material
**Como** usuario
**Quiero** subir un archivo PDF/DOCX con el temario de un curso
**Para** generar un curso automáticamente

**Criterios de aceptación:**
- [ ] Botón "Crear curso desde material" en dashboard
- [ ] Input file acepta PDF, DOCX, TXT
- [ ] Límite de tamaño: 10MB
- [ ] Upload con barra de progreso
- [ ] Archivo se guarda en Storage
- [ ] Muestra mensaje "Material subido exitosamente"

**Prioridad:** Alta (Fase 2)

#### HU-6.2: Generar Curso desde Material
**Como** usuario
**Quiero** que el sistema genere un curso desde mi material
**Para** no tener que crear el contenido manualmente

**Criterios de aceptación:**
- [ ] Después de upload → botón "Generar curso"
- [ ] Sistema procesa material (parser + LLM)
- [ ] Genera: unidades, teoría, quizzes, laboratorios, exámenes
- [ ] Si material incompleto → enriquece automáticamente
- [ ] Curso generado aparece en estado "draft"
- [ ] Notificación cuando generación completa

**Prioridad:** Alta (Fase 2)

#### HU-6.3: Revisar Curso Generado
**Como** usuario
**Quiero** revisar y editar el curso generado
**Para** corregir errores o mejorar contenido

**Criterios de aceptación:**
- [ ] Vista de edición para curso draft
- [ ] Editar: unidades, teoría, quizzes, laboratorios, exámenes
- [ ] Preview de cómo se verá para estudiantes
- [ ] Botón "Guardar cambios"
- [ ] Botón "Publicar curso"

**Prioridad:** Alta (Fase 2)

#### HU-6.4: Publicar Curso Generado
**Como** usuario
**Quiero** publicar mi curso generado
**Para** que otros puedan tomarlo

**Criterios de aceptación:**
- [ ] Botón "Publicar" disponible solo después de revisión
- [ ] Confirmación modal "¿Publicar curso?"
- [ ] Al publicar → estado cambia a "published"
- [ ] Curso aparece en catálogo público
- [ ] Notificación "Curso publicado exitosamente"

**Prioridad:** Alta (Fase 2)

### Épica 7: Admin (Fase 2)

#### HU-7.1: Ver Estadísticas
**Como** admin
**Quiero** ver estadísticas de uso de la plataforma
**Para** entender qué cursos son populares

**Criterios de aceptación:**
- [ ] Dashboard admin con métricas:
  - Total de usuarios
  - Total de cursos publicados
  - Top 5 cursos más populares
  - Tasa de finalización por curso
- [ ] Gráficos visuales (opcional)

**Prioridad:** Media (Fase 2)

#### HU-7.2: Revisar Cursos Generados
**Como** admin
**Quiero** revisar cursos generados por usuarios
**Para** asegurar calidad antes de publicar

**Criterios de aceptación:**
- [ ] Lista de cursos en estado "pending_review"
- [ ] Vista de preview del curso
- [ ] Botones "Aprobar" y "Rechazar"
- [ ] Comentario opcional al rechazar
- [ ] Al aprobar → curso se publica
- [ ] Al rechazar → usuario recibe notificación

**Prioridad:** Media (Fase 2)

#### HU-7.3: Gestionar Usuarios
**Como** admin
**Quiero** gestionar usuarios (banear, cambiar rol)
**Para** mantener la seguridad de la plataforma

**Criterios de aceptación:**
- [ ] Lista de usuarios con email, rol, fecha de registro
- [ ] Acción "Cambiar rol" (student → author → admin)
- [ ] Acción "Banear usuario"
- [ ] Confirmación para acciones destructivas

**Prioridad:** Baja (Fase 2)

## Funcionalidades Opcionales (Futuras)

### FO-1: Certificaciones PDF
**Descripción:** Generar PDF descargable al aprobar examen final
**Prioridad:** Baja
**Fase:** Futura

### FO-2: Comunidad/Foro
**Descripción:** Foro de discusión por unidad o laboratorio
**Prioridad:** Baja
**Fase:** Futura

### FO-3: Analytics de Progreso
**Descripción:** Dashboard con gráficos de tiempo por unidad
**Prioridad:** Baja
**Fase:** Futura

### FO-4: Modo Offline (PWA)
**Descripción:** PWA para estudiar sin conexión
**Prioridad:** Baja
**Fase:** Futura

### FO-5: Multi-idioma
**Descripción:** Traducción automática de contenido
**Prioridad:** Baja
**Fase:** Futura

### FO-6: Compartir Cursos
**Descripción:** Catálogo público de cursos creados por usuarios
**Prioridad:** Baja
**Fase:** Futura

### FO-7: Versionado de Cursos
**Descripción:** Mantener historial de cambios en cursos
**Prioridad:** Baja
**Fase:** Futura

## Mapa de Funcionalidades por Fase

### MVP (Fase 1)
- ✅ HU-1.1: Ver catálogo
- ✅ HU-1.2: Ver detalle de curso
- ✅ HU-2.1: Completar unidad teórica
- ✅ HU-2.2: Completar laboratorio
- ✅ HU-2.3: Ver explicación detallada
- ✅ HU-3.1: Rendir examen parcial
- ✅ HU-3.2: Rendir examen final
- ✅ HU-4.1: Ver mi progreso
- ✅ HU-4.2: Resetear progreso
- ✅ HU-5.1: Crear curso (manual)
- ✅ HU-5.2: Editar curso (manual)
- ✅ HU-5.3: Validar curso

### Fase 2
- ✅ HU-5.1: Crear curso (UI)
- ✅ HU-5.2: Editar curso (UI)
- ✅ HU-6.1: Subir material
- ✅ HU-6.2: Generar curso desde material
- ✅ HU-6.3: Revisar curso generado
- ✅ HU-6.4: Publicar curso generado
- ✅ HU-7.1: Ver estadísticas
- ✅ HU-7.2: Revisar cursos generados
- ✅ HU-7.3: Gestionar usuarios

### Futuras
- FO-1: Certificaciones PDF
- FO-2: Comunidad/foro
- FO-3: Analytics de progreso
- FO-4: Modo offline (PWA)
- FO-5: Multi-idioma
- FO-6: Compartir cursos
- FO-7: Versionado de cursos
