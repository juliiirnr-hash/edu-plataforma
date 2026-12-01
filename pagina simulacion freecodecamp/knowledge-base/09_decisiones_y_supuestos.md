# 09. Decisiones y Supuestos

## Decisiones de Diseño Documentadas

### D-01: Stack Frontend - Vite + React
**Fecha:** 2026-10-06
**Decisión:** Usar Vite + React + TypeScript para el frontend

**Justificación:**
- Vite ofrece DX superior (HMR instantáneo, build rápido)
- React tiene ecosistema maduro y gran comunidad
- TypeScript提供了 type safety critical para proyecto de esta escala
- Alineado con habilidades del equipo

**Alternativas consideradas:**
- Next.js: Descartado porque Fase 1 es client-side puro, no necesitamos SSR
- Vue: Descartado por preferencia del equipo por React

**Trade-offs:**
- ✅ DX superior, build rápido
- ✅ Ecosistema React maduro
- ❌ Next.js sería mejor si necesitáramos SSR en el futuro

---

### D-02: Arquitectura Completa desde el Inicio
**Fecha:** 2026-10-06
**Decisión:** Implementar backend desde el día 1 (Enfoque C)

**Justificación:**
- Aunque Fase 1 es client-side, tener backend preparado facilita transición a Fase 2
- Evita refactor mayor cuando se agregue generación de cursos
- Permite separar concerns (frontend vs backend) desde el inicio

**Alternativas consideradas:**
- Enfoque A (minimalista): Todo client-side, backend después
- Enfoque B (preparado): Frontend preparado pero sin backend implementado

**Trade-offs:**
- ✅ Transición suave a Fase 2
- ✅ Arquitectura definitiva desde el inicio
- ❌ Overhead técnico para MVP
- ❌ Deployment más complejo

---

### D-03: Ubicación del Proyecto - edu-platform/
**Fecha:** 2026-10-06
**Decisión:** Crear carpeta `edu-platform/` dentro del workspace actual

**Justificación:**
- AGENTS.md menciona `edu-platform/` como ubicación del proyecto
- Permite mantener materiales de referencia (archivos_cursos, capturas) fuera del código
- Estructura limpia: proyecto vivo separado de recursos

**Alternativas consideradas:**
- Usar directorio actual como raíz del proyecto
- Crear en ubicación externa

**Trade-offs:**
- ✅ Separación clara entre código y recursos
- ✅ Consistente con documentación existente
- ❌ Estructura de carpetas más profunda

---

### D-04: Validación de SQL por Resultados
**Fecha:** 2026-10-06
**Decisión:** Validar resultados de queries SQL, no sintaxis exacta

**Justificación:**
- Enfoca en output correcto, no en cómo se logra
- Permite flexibilidad en cómo el usuario escribe queries
- Más simple de implementar (comparar arrays de objetos)

**Alternativas consideradas:**
- Validación completa: sintaxis + resultados + performance
- Validación de sintaxis: parsear SQL y validar gramática

**Trade-offs:**
- ✅ Más flexible para usuario
- ✅ Implementación más simple
- ❌ No detecta queries ineficientes
- ❌ No valida si el usuario usó la técnica correcta

---

### D-05: Persistencia en localStorage (MVP)
**Fecha:** 2026-10-06
**Decisión:** Usar localStorage para persistencia de progreso en MVP

**Justificación:**
- Sin backend inicial, localStorage es la única opción client-side
- Suficiente para MVP (progreso no necesita ser multi-dispositivo)
- Simple de implementar

**Alternativas consideradas:**
- IndexedDB: Más capacidad pero más complejo
- Cookies: No adecuadas para grandes volúmenes de datos

**Trade-offs:**
- ✅ Simple de implementar
- ✅ Sin dependencias externas
- ❌ Progreso no se sincroniza entre dispositivos
- ❌ Se pierde si usuario borra localStorage
- ❌ Cuota limitada (~5-10MB)

---

### D-06: Tipos de Lección - teorico-quiz y laboratorio
**Fecha:** 2026-10-06
**Decisión:** Solo dos tipos de lección: `teorico-quiz` y `laboratorio`

**Justificación:**
- Simplifica arquitectura
- Cubre todos los casos de uso (teoría + práctica)
- freeCodeCamp mezcla todo como "challenges", pero nosotros queremos separación explícita

**Alternativas consideradas:**
- Agregar tercer tipo (ej. "video")
- Tipos más granulares (quiz-simple, quiz-multiple, lab-basic, lab-advanced)

**Trade-offs:**
- ✅ Simplicidad
- ✅ Cobertura completa de casos de uso
- ❌ Menos flexibilidad para futuros tipos de contenido

---

### D-07: Exámenes Parciales cada 4 Unidades
**Fecha:** 2026-10-06
**Decisión:** Bloquear avance cada 4 unidades con examen parcial

**Justificación:**
- Crea checkpoints regulares para validar comprensión
- Previene que el usuario avance sin fundamento
- Balance entre libertad y validación

**Alternativas consideradas:**
- Sin exámenes parciales (solo examen final)
- Exámenes parciales cada 2 unidades (más frecuente)
- Exámenes parciales cada 6 unidades (menos frecuente)

**Trade-offs:**
- ✅ Checkpoints regulares
- ✅ Balance adecuado
- ❌ Puede frustrar si usuario prefiere fluidez
- ❌ Configuración hardcodeada (no flexible por curso)

---

### D-08: Reintentos Ilimitados de Examen
**Fecha:** 2026-10-06
**Decisión:** Permitir reintentos ilimitados de exámenes en MVP

**Justificación:**
- Reduce frustración en fase de aprendizaje
- Fomenta práctica sin penalización
- Simple de implementar

**Alternativas consideradas:**
- Limite de 3 intentos
- Cooldown entre intentos (ej. 1 hora)
- Penalización en puntaje por intento

**Trade-offs:**
- ✅ Menos frustración
- ✅ Fomenta práctica
- ❌ Puede llevar a "brute force" (adivinar respuestas)
- ❌ No simula presión real de examen

---

### D-09: Generación de Cursos - LLM en Backend
**Fecha:** 2026-10-06
**Decisión:** Procesamiento de documentos y generación por LLM en backend

**Justificación:**
- Procesamiento de archivos (PDF/DOCX) es pesado para browser
- LLM API calls requieren API keys (no deberían estar en frontend)
- Permite cola de tareas asíncronas

**Alternativas consideradas:**
- Todo en frontend (browser-based)
- Híbrido: frontend parsea, backend genera

**Trade-offs:**
- ✅ API keys seguras en backend
- ✅ Procesamiento pesado en servidor
- ✅ Cola de tareas posible
- ❌ Requiere backend antes de Fase 2
- ❌ Mayor complejidad de deployment

---

### D-10: Enriquecimiento Automático de Material
**Fecha:** 2026-10-06
**Decisión:** LLM detecta gaps y enriquece material automáticamente

**Justificación:**
- Los usuarios pueden subir material incompleto
- Mejora calidad de cursos generados
- Usuario puede rechazar enriquecimiento si no lo desea

**Alternativas consideradas:**
- No enriquecer (usar material tal cual)
- Preguntar al usuario si quiere enriquecer antes de generar

**Trade-offs:**
- ✅ Mejora calidad de cursos
- ✅ Automático y conveniente
- ❌ Puede agregar contenido no deseado
- ❌ Aumenta costo de tokens LLM

---

## Supuestos Inferidos

### S-01: Materiales de Estudio Existentes
**Suposición:** Los archivos en `archivos_cursos/` contienen programas analíticos completos para Bases de Datos 1 y 2.

**Validación:** Requerir revisión manual de archivos para confirmar completitud.
**Riesgo:** Si incompletos, se necesitará investigación adicional.

---

### S-02: Capturas de freeCodeCamp son Actuales
**Suposición:** Las capturas en `capturas_freecodecamp/` representan la UI actual de freeCodeCamp.

**Validación:** Comparar con freeCodeCamp.org para confirmar.
**Riesgo:** Si freeCodeCamp cambió su UI, las capturas pueden estar desactualizadas.

---

### S-03: Usuario tiene Conocimiento Técnico Básico
**Suposición:** El usuario objetivo tiene conocimientos básicos de tecnología (sabe navegar web, usar computadora).

**Validación:** No hay validación técnica en MVP.
**Riesgo:** Si usuario es completamente nuevo en tecnología, puede tener dificultades.

---

### S-04: Disponibilidad de LLM API en Fase 2
**Suposición:** Tendremos acceso a una LLM API (OpenAI o Anthropic) para Fase 2.

**Validación:** Requiere setup de cuenta y pago.
**Riesgo:** Si no hay acceso, Fase 2 no puede implementarse.

---

### S-05: Capacidad de localStorage es Suficiente
**Suposición:** localStorage (~5-10MB) es suficiente para almacenar progreso de cursos.

**Validación:** Monitorear tamaño de datos en uso.
**Riesgo:** Si progreso excede cuota, localStorage fallará.

---

### S-06: Browser Soporta Monaco Editor
**Suposición:** Los browsers objetivo soportan Monaco Editor (Chrome, Firefox, Safari, Edge modernos).

**Validación:** Testear en browsers principales.
**Riesgo:** Si browser antiguo, Monaco puede no funcionar.

---

### S-07: Usuario Entiende SQL Básico
**Suposición:** El usuario entiende conceptos básicos de SQL antes de tomar cursos de bases de datos.

**Validación:** No hay prerequisitos técnicos en MVP.
**Riesgo:** Si usuario es completamente nuevo en SQL, puede tener dificultades iniciales.

---

### S-08: Generación de Cursos es Factible con LLM Actual
**Suposición:** LLMs actuales (GPT-4, Claude) pueden generar contenido educativo de calidad suficiente.

**Validación:** Prototipar con prompt engineering y evaluar calidad.
**Riesgo:** Si calidad es insuficiente, Fase 2 puede no ser viable.

---

### S-09: Equipo Tiene Experiencia con React
**Suposición:** El equipo de desarrollo tiene experiencia con React y TypeScript.

**Validación:** Confirmar con equipo.
**Riesgo:** Si no hay experiencia, curva de aprendizaje será más alta.

---

### S-10: freeCodeCamp UI es Referencia Adecuada
**Suposición:** La UI de freeCodeCamp es una referencia adecuada para nuestro caso de uso (educación técnica).

**Validación:** freeCodeCamp está enfocado en programación web, no en bases de datos teóricas.
**Riesgo:** UI puede no ser óptima para contenido teórico profundo.

---

## Decisiones Pendientes

### DP-01: Framework de Estilos
**Pregunta:** CSS Modules vs Tailwind CSS?
**Estado:** No decidido
**Impacto:** Medio - afecta DX y tamaño de bundle
**Deadline:** Antes de empezar implementación frontend

### DP-02: State Management
**Pregunta:** React Context API vs Zustand vs Redux?
**Estado:** No decidido
**Impacto:** Medio - afecta arquitectura de estado
**Deadline:** Antes de empezar implementación frontend

### DP-03: Backend Framework
**Pregunta:** Express (Node) vs FastAPI (Python)?
**Estado:** No decidido
**Impacto:** Alto - afecta stack completo de backend
**Deadline:** Antes de empezar implementación backend

### DP-04: LLM Provider
**Pregunta:** OpenAI GPT-4 vs Anthropic Claude vs modelo local?
**Estado:** No decidido
**Impacto:** Alto - afecta costo y calidad de Fase 2
**Deadline:** Antes de implementar Fase 2

### DP-05: Storage Solution
**Pregunta:** AWS S3 vs Google Cloud Storage vs local filesystem?
**Estado:** No decidido
**Impacto:** Medio - afecta infraestructura de Fase 2
**Deadline:** Antes de implementar Fase 2

### DP-06: Caching Strategy
**Pregunta:** Redis vs memoria?
**Estado:** No decidido
**Impacto:** Bajo - optimización de performance
**Deadline:** Después de MVP, cuando sea necesario

## Historial de Cambios

| Fecha | Decisión | Cambio | Razón |
|-------|----------|--------|--------|
| 2026-10-06 | D-02 | Arquitectura completa desde el inicio | Facilitar transición a Fase 2 |
