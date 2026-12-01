# Design: backend-foundation

## Context

Ver `proposal.md` (Why). Estado actual: el frontend funciona 100% con localStorage y no hay backend. `progressService.ts` lee/escribe `localStorage` con clave `edu-platform-progress`. No hay carpeta `edu-platform/backend/`. El ROADMAP Fase 6 pide preparar backend para Fase 2 (generación de cursos con LLM, autenticación JWT, persistencia real).

## Goals / Non-Goals

- Goals: servidor Express + TypeScript, base de datos PostgreSQL con Prisma, endpoints REST para cursos, progreso y uploads, validación con Zod, CORS para el frontend, todo corriendo en puerto 3001 sin chocar con Vite (5174).
- Non-Goals: autenticación JWT real (se deja placeholder), generación de cursos con LLM (se deja placeholder), despliegue en producción, WebSockets, GraphQL.

## Decisions

- **Stack:** Express + TypeScript + Prisma + PostgreSQL (Opción A). Reutiliza TypeScript del frontend, evita mantener dos lenguajes en el MVP.
- **Puerto:** 3001 (frontend usa 5174, no hay conflicto).
- **CORS:** habilitado para `http://localhost:5174` para que el frontend pueda consumir el backend en desarrollo.
- **Variables de entorno:** `.env` con `DATABASE_URL`, `PORT`, `CORS_ORIGIN`. No se commitea `.env` real, solo `.env.example`.
- **Estructura de carpetas:**
  - `edu-platform/backend/prisma/schema.prisma` - esquema y migraciones
  - `edu-platform/backend/src/index.ts` - punto de entrada
  - `edu-platform/backend/src/routes/courses.ts` - rutas de cursos
  - `edu-platform/backend/src/routes/progress.ts` - rutas de progreso
  - `edu-platform/backend/src/routes/upload.ts` - rutas de upload
  - `edu-platform/backend/src/middleware/validate.ts` - validación con Zod
  - `edu-platform/backend/src/middleware/cors.ts` - configuración CORS
- **Esquema Prisma:** `users` (id, email, name, createdAt), `courses` (id, title, description, category, level, createdAt), `progress` (id, userId, courseId, completedUnits, currentUnit, updatedAt), `uploads` (id, filename, originalName, mimeType, size, path, createdAt).
- **Frontend sin cambios:** el frontend sigue funcionando con localStorage; el backend es optativo para el MVP actual. No se modifica ningún archivo de `edu-platform/frontend/src/`.

## Risks / Trade-offs

- [Risk] Puerto 3001 ya ocupado por otro proceso → Mitigación: usar variable `PORT` en `.env`.
- [Risk] PostgreSQL no instalado en la máquina del desarrollador → Mitigación: documentar cómo instalarlo o usar Docker; dejar el código listo para correr con Docker Compose.
- [Risk] Diferencia entre localStorage y backend → Mitigación: documentar que el backend es optativo y que el frontend sigue funcionando sin él hasta Fase 2.

## Migration Plan

Aditivo: nueva carpeta `edu-platform/backend/` sin tocar nada del frontend. Rollback: borrar la carpeta `edu-platform/backend/`. No hay migración de datos (primera versión).

## Open Questions

Ninguna.
