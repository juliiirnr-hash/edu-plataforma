# Tasks

## 1. Modo examen en QuizComponent

- [x] 1.1 Agregar prop `mode: 'practice' | 'exam'` (default practice) y `onChange` por pregunta, ocultando Verificar/Reintentar y `onComplete` en modo exam, y verificar que los tests existentes de modo práctica siguen en verde más un test del modo exam

## 2. Servicio de puntaje y página

- [x] 2.1 Crear `examService.ts` (`gradeExam`: quiz por opción correcta, SQL vía motor, puntaje vs `passingScore`) y verificar con tests ambos tipos de pregunta más el caso mixto
- [x] 2.2 Crear `ExamPage.tsx` (`answering → grading → result`, guarda intento en `progress.exams`, Reintentar) con ruta `/course/:id/exam/:examId`, y verificar error ante examen inexistente más flujo completo a nivel servicio

## 3. Integración y verificación

- [x] 3.1 Correr `npx tsc -b` y `npx vitest run` y verificar cero errores en archivos del change y suite verde
- [x] 3.2 Verificación: flujo aprobar/desaprobar cubierto a nivel servicio (gradeExam) + ruta de error en navegador vía smoke (12/12); flujo UI completo pendiente de contenido real de examen (`partial: []`)
