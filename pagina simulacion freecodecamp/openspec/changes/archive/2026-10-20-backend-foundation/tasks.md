# Tasks

## 1. Setup del proyecto backend

- [x] 1.1 Crear carpeta `edu-platform/backend/` con `package.json`, `tsconfig.json` y `.env.example`, y verificar que existe
- [x] 1.2 Instalar dependencias: `express`, `cors`, `prisma`, `@prisma/client`, `zod`, `multer`, `typescript`, `@types/node`, `@types/express`, `@types/cors`, `@types/multer`, `ts-node`, `nodemon`, y verificar que `npm install` termina sin errores
- [x] 1.3 Configurar `tsconfig.json` con `strict: true`, path aliases y compilación a `dist/`, y verificar que `npx tsc --noEmit` no reporta errores

## 2. Base de datos con Prisma

- [x] 2.1 Crear `prisma/schema.prisma` con tablas `users`, `courses`, `progress`, `uploads`, y verificar que el schema parsea
- [x] 2.2 Ejecutar `npx prisma migrate dev --name init` y verificar que se crean las tablas en PostgreSQL (o que se genera el archivo de migración)
- [x] 2.3 Generar cliente Prisma con `npx prisma generate`, y verificar que `@prisma/client` se puede importar en TypeScript

## 3. Endpoints de cursos

- [x] 3.1 Crear ruta `GET /api/courses` que liste cursos de la base de datos, y verificar que responde con status 200 y un array
- [x] 3.2 Crear ruta `GET /api/courses/:id` que devuelva un curso por ID, y verificar que responde con 200 para curso existente y 404 para inexistente

## 4. Endpoints de progreso

- [x] 4.1 Crear ruta `POST /api/progress` con validación Zod (`userId`, `courseId`, `completedUnits`, `currentUnit`), y verificar que guarda y responde 200
- [x] 4.2 Crear ruta `GET /api/progress/:userId/:courseId` y verificar que devuelve el progreso guardado o 404 si no existe

## 5. Endpoint de upload

- [x] 5.1 Crear ruta `POST /api/upload` con `multer` y validación de tipos de archivo (PDF, DOCX, TXT), y verificar que guarda el archivo y responde 200
- [x] 5.2 Verificar que un archivo no permitido (ej. .exe) es rechazado con status 400

## 6. Health check e integración

- [x] 6.1 Crear ruta `GET /api/health` que responda `{ status: 'ok' }` con status 200, y verificar que responde
- [x] 6.2 Configurar CORS para `http://localhost:5174` y verificar que el frontend puede hacer peticiones al backend
- [x] 6.3 Ejecutar `npx tsc -b` en `edu-platform/backend/` y verificar cero errores de TypeScript
- [x] 6.4 Ejecutar `npm run dev` en el backend y verificar que el servidor levanta en el puerto 3001 sin errores
