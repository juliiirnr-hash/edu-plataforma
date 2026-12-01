# Proposal

## Why

El MVP actual solo persiste progreso en localStorage del navegador. El roadmap Fase 6 exige preparar el backend para Fase 2 (generación de cursos, autenticación, persistencia real de progreso y upload de archivos). Sin backend no hay forma de guardar progreso entre dispositivos ni de recibir cursos generados por LLM.

## What Changes

- Nueva carpeta `edu-platform/backend/` con proyecto Node.js + Express + TypeScript.
- ORM Prisma + base de datos PostgreSQL con esquema inicial: `users`, `courses`, `progress`, `uploads`.
- Endpoints REST:
  - `GET /api/health` - salud del servicio
  - `GET /api/courses` - listar cursos
  - `GET /api/courses/:id` - obtener un curso
  - `POST /api/progress` - guardar progreso de usuario (Fase 2)
  - `GET /api/progress/:userId/:courseId` - obtener progreso (Fase 2)
  - `POST /api/upload` - subir archivos (placeholder para Fase 2)
- Integración con Zod para validar payloads de entrada.
- El frontend sigue funcionando con localStorage; el backend está disponible pero no es obligatorio para el MVP actual.

## Capabilities

### New Capabilities

- `backend-foundation`: servidor backend con base de datos relacional para persistencia de usuarios, cursos, progreso y archivos subidos.

### Modified Capabilities

Ninguna.

## Impact

- Afecta: nueva carpeta `edu-platform/backend/` con `package.json`, `tsconfig.json`, `prisma/schema.prisma`, `src/` con rutas y controladores.
- No toca archivos del frontend existente. Sin **BREAKING**.
