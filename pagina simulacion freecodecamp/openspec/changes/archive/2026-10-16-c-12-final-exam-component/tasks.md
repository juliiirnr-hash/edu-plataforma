# Tasks

## 1. Extensión de useProgress Hook

- [x] 1.1 Agregar función markCourseCompleted(courseId) a useProgress hook que actualiza el campo completedAt en el progreso del curso y verifica que el campo se guarda correctamente en localStorage con el timestamp actual

- [x] 1.2 Actualizar ProgressSchema Zod para incluir campo completedAt opcional (Date | null) y verificar que la validación del schema actual no rompe

## 2. Componente CompletionScreen

- [x] 2.1 Crear componente CompletionScreen.tsx con mensaje de felicitación y badge visual de certificación y verificar que el componente renderiza correctamente en modo oscuro

- [x] 2.2 Agregar botón "Volver al catálogo" en CompletionScreen que navega a /courses y verificar que la navegación funciona correctamente

## 3. Componente FinalExamComponent

- [x] 3.1 Crear FinalExamComponent.tsx que importe y reutilice ExamQuestionList y ExamResultDisplay de C-11 y verificar que el componente compila sin errores

- [x] 3.2 Implementar verificación allUnitsCompleted() que compara progress.completedUnits.length con course.units.length y verificar que retorna true solo cuando todas las unidades están completadas

- [x] 3.3 Agregar lógica en FinalExamComponent para mostrar modal "Faltan X unidades" cuando allUnitsCompleted() retorna false y verificar que el modal lista correctamente las unidades faltantes

- [x] 3.4 Integrar carga de examen final desde course.finalExam usando examService.ts y verificar que el examen se carga correctamente desde el JSON del curso

- [x] 3.5 Agregar callback onComplete que llama markCourseCompleted(courseId) cuando score >= passingScore y verificar que el campo completedAt se guarda en localStorage

- [x] 3.6 Mostrar CompletionScreen cuando el examen final es aprobado y verificar que la pantalla de felicitación aparece con el badge

- [x] 3.7 Mantener lógica de reintentos igual a C-11 (sin límite de intentos) y verificar que el usuario puede reintentar el examen final si no aprueba

## 4. Integración con Routing

- [x] 4.1 Agregar ruta /course/:id/final-exam en React Router que renderiza FinalExamComponent y verificar que la ruta es accesible

- [x] 4.2 Modificar vista de última unidad para mostrar botón "Rendir examen final" cuando todas las unidades están completadas y verificar que el botón aparece solo en ese caso

- [x] 4.3 Implementar navegación desde botón de examen final a la ruta /course/:id/final-exam y verificar que la navegación carga el componente correctamente

## 5. Tests

- [x] 5.1 Escribir test unitario para markCourseCompleted() que verifica que completedAt se guarda en localStorage y verificar que el test pasa

- [x] 5.2 Escribir test unitario para allUnitsCompleted() que verifica retorna true cuando todas las unidades están completadas y false en caso contrario y verificar que el test pasa

- [x] 5.3 Escribir test de integración para FinalExamComponent que simula flujo completo: carga examen, responde, aprueba, marca curso completado y verifica que el progreso en localStorage es correcto

- [x] 5.4 Escribir test de integración para examen final no aprobado que verifica que el curso permanece en progreso y se permite reintentar y verificar que el test pasa

- [x] 5.5 Ejecutar todos los tests del proyecto y verificar que no hay regresiones en componentes existentes (C-10, C-11)
