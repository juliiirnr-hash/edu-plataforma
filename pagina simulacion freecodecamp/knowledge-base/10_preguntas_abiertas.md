# 10. Preguntas Abiertas

## Inconsistencias Detectadas

### I-01: Granularidad de Unidades por Curso
**Descripción:** Los archivos en `archivos_cursos/` no definen claramente cuántas unidades debe tener cada curso.

**Impacto:** Alto - afecta estructura de JSON y longitud de cursos
**Requiere decisión:** Antes de crear contenido JSON
**Área:** Contenido

**Opciones:**
- (a) 8-12 unidades por curso (2-3 exámenes parciales)
- (b) 12-16 unidades por curso (3-4 exámenes parciales)
- (c) Dejar variable según longitud del material

**Recomendación:** (a) 8-12 unidades - balance entre profundidad y completitud.

---

### I-02: Cantidad de Preguntas por Examen
**Descripción:** No está definido cuántas preguntas deben tener los exámenes parciales y finales.

**Impacto:** Medio - afecta tiempo de examen y validación
**Requiere decisión:** Antes de crear exámenes
**Área:** Evaluaciones

**Opciones:**
- (a) 10-15 preguntas por parcial, 30-40 por final
- (b) 15-20 preguntas por parcial, 40-50 por final
- (c) Basado en número de unidades (ej. 2 preguntas por unidad)

**Recomendación:** (a) 10-15 parcial, 30-40 final - balance adecuado de tiempo y cobertura.

---

### I-03: Backend Framework No Definido
**Descripción:** En D-03 se decidió backend desde el inicio, pero no se definió si será Express (Node) o FastAPI (Python).

**Impacto:** Alto - afecta stack completo de backend
**Requiere decisión:** Antes de implementar backend
**Área:** Arquitectura

**Opciones:**
- (a) Express + TypeScript (Node.js)
- (b) FastAPI + Python
- (c) Otro framework

**Recomendación:** Depende de experiencia del equipo - sugerir encuesta al equipo.

---

### I-04: LLM Provider No Definido
**Descripción:** Fase 2 requiere LLM, pero no se definió cuál provider usar.

**Impacto:** Alto - afecta costo y calidad de generación
**Requiere decisión:** Antes de implementar Fase 2
**Área:** Fase 2 - Generación de cursos

**Opciones:**
- (a) OpenAI GPT-4
- (b) Anthropic Claude
- (c) Modelo local (Llama, Mistral)
- (d) Multi-provider (fallback)

**Recomendación:** Prototipar con ambos GPT-4 y Claude, comparar calidad y costo.

---

### I-05: Estructura de edu-platform/ No Implementada
**Descripción:** Se decidió crear carpeta `edu-platform/` pero aún no existe.

**Impacto:** Alto - bloquea inicio de implementación
**Requiere decisión:** Inmediata
**Área:** Estructura de directorios

**Acción requerida:** Crear estructura de carpetas `edu-platform/frontend/`, `edu-platform/backend/`, `edu-platform/content/`.

---

## Preguntas Abiertas Priorizadas

### P1: ¿Cómo manejar validación de SQL en laboratorios?
**Prioridad:** Alta
**Área:** Laboratorios
**Contexto:** D-04 decidió validar por resultados, pero hay detalles sin resolver.

**Sub-preguntas:**
- ¿Validar solo el output final o también el plan de ejecución?
- ¿Permitir queries que retornan más columnas de las necesarias?
- ¿Validar orden de filas (ORDER BY) o ignorarlo?
- ¿Cómo manejar casos donde hay múltiples soluciones válidas?

**Opciones:**
- (a) Validación estricta: output debe coincidir exactamente (orden, columnas, filas)
- (b) Validación flexible: validar que expected rows estén en output, ignorar orden y columnas extra
- (c) Validación semántica: LLM analiza si la query logra el objetivo (más complejo)

**Recomendación:** (b) Validación flexible - menos frustrante para usuario.

---

### P2: ¿Mostrar feedback en tiempo real durante examen?
**Prioridad:** Alta
**Área:** Exámenes
**Contexto:** RN-12 dice mostrar feedback solo al final, pero puede ser estricto.

**Sub-preguntas:**
- ¿Mostrar correcto/incorrecto inmediato después de cada pregunta?
- ¿Mostrar solo al final del examen completo?
- ¿Opción mixta: feedback inmediato pero sin penalización?

**Opciones:**
- (a) Feedback solo al final (actual RN-12)
- (b) Feedback inmediato por pregunta
- (c) Configurable por curso/autor

**Recomendación:** (a) Feedback solo al final - simula presión real de examen.

---

### P3: ¿Usuario puede revisar lecciones ya aprobadas?
**Prioridad:** Media
**Área:** Progreso
**Contexto:** Una vez aprobada una unidad, ¿puede el usuario volver a leer la teoría?

**Opciones:**
- (a) Sí, puede revisar sin rehacer ejercicios
- (b) Sí, pero debe rehacer ejercicios para marcar como "revisado"
- (c) No, una vez aprobada no puede volver

**Recomendación:** (a) Sí, puede revisar - fomenta repaso sin penalización.

---

### P4: ¿Cómo manejar reintentos en exámenes parciales?
**Prioridad:** Media
**Área:** Exámenes
**Contexto:** D-08 decidió reintentos ilimitados, pero puede necesitar refinamiento.

**Sub-preguntas:**
- ¿Cooldown entre intentos (ej. 1 hora)?
- ¿Mostrar preguntas diferentes en cada intento?
- ¿Penalizar puntaje por intento (ej. -5% por intento)?

**Opciones:**
- (a) Reintentos ilimitados sin restricciones (actual D-08)
- (b) Reintentos con cooldown (ej. 1 hora)
- (c) Reintentos con penalización de puntaje

**Recomendación:** (a) Reintentos ilimitados - mantener simple en MVP, agregar restricciones en Fase 2 si necesario.

---

### P5: ¿Sistema de hints/pistas en laboratorios?
**Prioridad:** Baja
**Área:** Laboratorios
**Contexto:** ¿Debería haber un sistema de hints si el usuario está atascado?

**Opciones:**
- (a) Sí, botón "Pista" que revela una hint progresiva
- (b) Sí, hints automáticas después de N intentos fallidos
- (c) No, el usuario debe resolver solo con la consigna

**Recomendación:** (c) No en MVP - añadir en Fase 2 si usuarios lo solicitan.

---

## Preguntas Abiertas - Fase 2

### P6: ¿Qué LLM usar para generación de cursos?
**Prioridad:** Alta (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** I-04 sin resolver.

**Opciones:**
- (a) OpenAI GPT-4
- (b) Anthropic Claude
- (c) Modelo local (Llama 3, Mistral)
- (d) Multi-provider con fallback

**Recomendación:** Prototipar con (a) y (b), comparar calidad/costo.

---

### P7: ¿Cómo manejar límite de tokens por curso?
**Prioridad:** Alta (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** Generar un curso completo puede consumir muchos tokens.

**Opciones:**
- (a) Streaming: generar en tiempo real, sin límite
- (b) Chunking: dividir material en chunks, generar por partes
- (c) Resumen primero: LLM resume material, luego genera desde resumen

**Recomendación:** (b) Chunking - más controlable y menos costoso.

---

### P8: ¿Cómo validar calidad del contenido generado?
**Prioridad:** Alta (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** RN-15 requiere validación humana, pero ¿cómo?

**Opciones:**
- (a) Revisión manual obligatoria por usuario que generó
- (b) Revisión manual por admin + sistema de votos de usuarios
- (c) Validación automática (LLM evalúa su propio output)

**Recomendación:** (a) Revisión manual por generador - (b) para fase posterior.

---

### P9: ¿Los cursos generados son públicos o privados?
**Prioridad:** Media (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** ¿Pueden otros usuarios ver cursos generados por otros?

**Opciones:**
- (a) Privados por defecto, opt-in para hacer público
- (b) Públicos por defecto, opt-out para mantener privado
- (c) Sistema de aprobación: admin aprueba antes de público

**Recomendación:** (a) Privados por defecto - control del usuario sobre su contenido.

---

### P10: ¿Cómo manejar enriquecimiento automático?
**Prioridad:** Media (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** D-10 decidió enriquecimiento automático, pero ¿cuándo?

**Opciones:**
- (a) Siempre enriquecer (detectar gaps y agregar)
- (b) A pedido del usuario (checkbox "Enriquecer material")
- (c) Basado en detección de gaps (solo si gaps significativos)

**Recomendación:** (c) Basado en detección - evita enriquecimiento innecesario.

---

### P11: ¿Soporte para qué formatos de archivo?
**Prioridad:** Media (Fase 2)
**Área:** Fase 2 - Upload
**Contexto:** RN-13 menciona PDF, DOCX, TXT, pero ¿otros?

**Opciones:**
- (a) Solo PDF, DOCX, TXT (mínimo viable)
- (b) + Imágenes con OCR (PNG, JPG)
- (c) + Presentaciones (PPT, PPTX)
- (d) + Audio/Video con transcripción

**Recomendación:** (a) MVP, agregar (b) si hay demanda.

---

### P12: ¿Cómo manejar versionado de cursos generados?
**Prioridad:** Baja (Fase 2)
**Área:** Fase 2 - Generación
**Contexto:** Si usuario edita un curso generado, ¿guardar versiones?

**Opciones:**
- (a) Sin versionado (solo versión actual)
- (b) Versionado automático (cada edición crea versión)
- (c) Versionado manual (usuario crea snapshot)

**Recomendación:** (a) Sin versionado en MVP - añadir en Fase 2 si necesario.

---

## Preguntas Resueltas (para referencia)

### R-01: Stack Frontend
**Estado:** Resuelto (D-01)
**Decisión:** Vite + React + TypeScript
**Fecha:** 2026-10-06

---

### R-02: Arquitectura
**Estado:** Resuelto (D-02)
**Decisión:** Backend desde el inicio (Enfoque C)
**Fecha:** 2026-10-06

---

### R-03: Ubicación del proyecto
**Estado:** Resuelto (D-03)
**Decisión:** Crear edu-platform/
**Fecha:** 2026-10-06

---

### R-04: Validación de SQL
**Estado:** Resuelto (D-04)
**Decisión:** Validar por resultados
**Fecha:** 2026-10-06

---

### R-05: Persistencia
**Estado:** Resuelto (D-05)
**Decisión:** localStorage en MVP
**Fecha:** 2026-10-06

---

## Próximos Pasos

1. **Resolver I-05:** Crear estructura de carpetas `edu-platform/`
2. **Resolver DP-01:** Decidir framework de estilos (CSS Modules vs Tailwind)
3. **Resolver DP-02:** Decidir state management (Context vs Zustand)
4. **Resolver DP-03:** Decidir backend framework (Express vs FastAPI)
5. **Revisar archivos_cursos/**: Validar completitud de materiales de estudio
6. **Prototipar validación SQL:** Implementar y testear opciones P1
