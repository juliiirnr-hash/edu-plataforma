\# Skill: Motor de Gestión de Exámenes y Progreso del Estudiante



\## 1. Hitos de Evaluación Obligatoria

El sistema debe imponer restricciones de avance basadas en exámenes para asegurar la retención de conocimientos:

\- \*\*Exámenes Parciales (Cada 4 unidades):\*\* Al completar los primeros 4 temas de un curso, el sistema bloquea el acceso a la Unidad 5 hasta que el usuario apruebe un examen parcial que combina preguntas de opción múltiple (quizzes) y un mini-laboratorio práctico.

\- \*\*Examen Final Integrador:\*\* Al finalizar la última unidad del curso (ej. Unidad 10 en Base de Datos 1), se exige la aprobación de un examen final acumulativo para completar el curso por completo.



\## 2. Lógica de Bloqueo y Desbloqueo (State Machine)

\- El Dashboard (Mapa de ruta) debe evaluar de forma dinámica el estado de cada unidad y examen:

&#x20; - `completada`: Con tilde verde, permite avanzar.

&#x20; - `disponible`: Habilitada para cursar.

&#x20; - `bloqueada`: Candado visual, requiere aprobar la unidad o examen previo.

\- El sistema de navegación no debe permitir saltarse lecciones ni forzar URLs de unidades bloqueadas sin pasar por la validación.



\## 3. Persistencia Segura y Manejo de Errores (`localStorage`)

\- Todo el progreso del usuario debe guardarse localmente utilizando una clave estructurada (ej. `edu-progress-v1`).

\- \*\*Regla estricta:\*\* Toda lectura y escritura en `localStorage` debe estar envuelta obligatoriamente en bloques `try/catch` para evitar fallos críticos en el navegador si el almacenamiento está desactivado o lleno.

