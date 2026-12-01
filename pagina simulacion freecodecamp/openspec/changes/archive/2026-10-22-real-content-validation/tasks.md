# Tasks

## 1. Contenido real de BD1 (Bases de Datos 1 - MySQL)

- [ ] 1.1 Crear unidad 1: Introducción a Bases de Datos (teorico-quiz, Markdown + quiz) y verificar que CourseSchema.parse() pasa
- [ ] 1.2 Crear unidad 2: Modelo Entidad-Relación (teorico-quiz) y verificar validación
- [ ] 1.3 Crear unidad 3: Normalización (teorico-quiz) y verificar validación
- [ ] 1.4 Crear unidad 4: Fundamentos SQL - Examen Parcial 1 (teorico-quiz con quiz de evaluación) y verificar validación
- [ ] 1.5 Crear unidad 5: JOINs y UNION (teorico-quiz) y verificar validación
- [ ] 1.6 Crear unidad 6: Subconsultas (teorico-quiz) y verificar validación
- [ ] 1.7 Crear unidad 7: Funciones de agregación, strings y fechas (teorico-quiz) y verificar validación
- [ ] 1.8 Crear unidad 8: Transacciones y concurrencia - Examen Parcial 2 (teorico-quiz) y verificar validación
- [ ] 1.9 Crear unidad 9: Administración de usuarios y permisos (teorico-quiz) y verificar validación
- [ ] 1.10 Crear unidad 10: Seguridad y backup - Examen Final (teorico-quiz acumulativo) y verificar validación

## 2. Contenido real de BD2 (Bases de Datos 2 - PostgreSQL + NoSQL)

- [ ] 2.1 Crear unidad 1: PostgreSQL Avanzado (laboratorio con dataset y testSuite) y verificar validación
- [ ] 2.2 Crear unidad 2: NoSQL y documentos JSON (teorico-quiz) y verificar validación
- [ ] 2.3 Crear unidad 3: Índices y optimización en PostgreSQL (laboratorio) y verificar validación
- [ ] 2.4 Crear unidad 4: NoSQL avanzado - Examen Parcial 1 (teorico-quiz) y verificar validación
- [ ] 2.5 Crear unidad 5: Almacenamiento y particionamiento (teorico-quiz) y verificar validación
- [ ] 2.6 Crear unidad 6: Replicación y alta disponibilidad (laboratorio) y verificar validación
- [ ] 2.7 Crear unidad 7: Consultas complejas y CTEs (teorico-quiz) y verificar validación
- [ ] 2.8 Crear unidad 8: Tuning y mantenimiento - Examen Parcial 2 (teorico-quiz) y verificar validación
- [ ] 2.9 Crear unidad 9: Migración y ETL (teorico-quiz) y verificar validación
- [ ] 2.10 Crear unidad 10: Arquitectura de datos - Examen Final (teorico-quiz acumulativo) y verificar validación

## 3. Script de validación y pruebas finales

- [x] 3.1 Crear `edu-platform/frontend/scripts/validate-course-content.js` que valide un JSON de curso con CourseSchema y verificar que pasa con bd1-mysql.json y bd2-postgres-nosql.json
- [x] 3.2 Ejecutar `npx tsc -b` en `edu-platform/frontend/` y verificar cero errores de TypeScript en archivos del change
- [x] 3.3 Ejecutar `npx vitest run` y verificar suite verde
- [ ] 3.4 Verificación en navegador: abrir `/course/bd1-mysql/unit-1` y confirmar que TheoryPanel muestra el Markdown real de la unidad 1
