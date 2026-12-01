# Design

## Context

El Dashboard actual (`Dashboard.tsx`) implementa una lista simple de cursos cargada desde `/courses.json`, pero este archivo no existe. El `contentService.ts` ya está diseñado para cargar un registro maestro `courses.json` (ver CHANGES.md §2.5), pero la implementación actual falla. El `progressService` ya existe y puede leer progreso desde localStorage. La arquitectura actual usa Vite + React + TypeScript con Tailwind CSS.

## Goals / Non-Goals

**Goals:**
- Crear `courses.json` como registro maestro de cursos con metadata ligera
- Mejorar Dashboard con filtros por categoría/dificultad e indicadores de progreso
- Configurar Vite para servir `courses.json` correctamente
- Mantener compatibilidad con el diseño existente de `contentService.loadCourses()`

**Non-Goals:**
- Modificar la estructura de los JSON de cursos completos (`content/bd1-mysql.json`, etc.)
- Cambiar el modelo de datos de progreso (reutilizar localStorage existente)
- Implementar paginación de cursos (MVP tiene solo 2 cursos)
- Agregar búsqueda de cursos por texto (filtros por categoría/dificultad son suficientes)

## Decisions

### D1: courses.json como registro maestro separado

**Rationale:**
- Coincide con el diseño existente en `contentService.loadCourses()` que ya espera `/courses.json`
- Permite carga eficiente del Dashboard (solo metadata ligera, no cursos completos)
- Escalable para Fase 2 cuando la plataforma genere cursos con IA
- Separa concerns: registro descubre cursos, contenido entrega material

**Alternativa considerada:**
- Cargar directamente los JSON de cursos desde `content/`
  - **Rechazado porque:** Cargaría cursos completos (500KB+) solo para mostrar título/descripción en Dashboard

**Formato de courses.json:**
```json
{
  "courses": [
    {
      "id": "bd1-mysql",
      "title": "Bases de Datos 1 - MySQL",
      "description": "Introducción a bases de datos relacionales con MySQL",
      "file": "/content/bd1-mysql.json",
      "category": "database",
      "level": "beginner",
      "estimatedHours": 40
    }
  ]
}
```

### D2: Filtros en Dashboard con estado local

**Rationale:**
- React useState es suficiente para filtros simples (categoría, dificultad)
- No requiere URL params porque no hay deep linking a filtros específicos
- UI simple: dropdowns o chips para selección

**Alternativa considerada:**
- URL params para filtros (`/?category=database&level=beginner`)
  - **Rechazado porque:** Adds complexity sin beneficio claro en MVP (no hay compartir de filtros)

### D3: Indicadores de progreso usando progressService existente

**Rationale:**
- `progressService.getProgress(courseId)` ya retorna estructura de progreso
- Reutilizar código existente reduce duplicación
- localStorage es suficiente para MVP (Fase 2 usará backend)

**Lógica de estado de curso:**
- **No iniciado:** `completedUnits.length === 0`
- **En progreso:** `completedUnits.length > 0 && !completedFinalExam`
- **Completado:** `completedFinalExam === true`

### D4: Configuración de Vite con publicDir

**Rationale:**
- Vite copia archivos de `public/` al build automáticamente
- Crear `public/courses.json` symlink o copia desde `content/courses.json`
- Alternativa: usar Vite plugin `vite-plugin-static-copy` para copiar desde `content/`

**Decisión:** Usar `vite-plugin-static-copy` para copiar `content/courses.json` a `public/courses.json` en build time, manteniendo la fuente en `content/` (coherente con otros archivos de contenido).

## Risks / Trade-offs

**R1: courses.json desincronizado con archivos de curso**
- **Mitigación:** Validar en tests que cada entrada en `courses.json` tenga su archivo correspondiente
- **Trade-off:** Requiere mantenimiento manual, pero aceptable para MVP con 2 cursos fijos

**R2: Progreso en localStorage puede fallar en modo privado**
- **Mitigación:** `progressService` ya tiene try/catch wrapper; Dashboard debe manejar `null` como "no iniciado"
- **Trade-off:** UX degradada en modo privado, pero funcionalidad críticas intactas

**R3: Filtros sin categorías disponibles**
- **Mitigación:** Derivar categorías dinámicamente de `courses.json` en lugar de hardcodear
- **Trade-off:** Filtros dependen de datos, pero más flexible y mantenible

## Migration Plan

1. Crear `content/courses.json` con las 2 entradas de curso (bd1-mysql, bd2-postgres-nosql)
2. Instalar `vite-plugin-static-copy` en `edu-platform/frontend/`
3. Configurar `vite.config.ts` para copiar `content/courses.json` a `public/courses.json`
4. Actualizar `Dashboard.tsx` con filtros e indicadores de progreso
5. Verificar que `contentService.loadCourses()` carga correctamente desde `/courses.json`
6. Agregar tests para filtros y estados de progreso

**Rollback:** Revertir cambios a `Dashboard.tsx` y `vite.config.ts`; `courses.json` puede eliminarse ya que no afecta cursos existentes.
