\# Skill: Motor de Diseño de Cuestionarios (Quizzes) y Teoría



\## 1. Estructura de la Unidad Teórica

Las unidades de tipo `"teorico-quiz"` no utilizan editores de código. Su propósito es afianzar los conceptos antes de pasar a la práctica.

\- \*\*Panel Izquierdo / Central (Teoría):\*\* Explicación profunda en Markdown enriquecido con subtítulos, tablas de comparación, ejemplos conceptuales y notas clave.

\- \*\*Panel Derecho (Evaluación interactiva):\*\* Un bloque de preguntas de opción múltiple (Multiple Choice) o Verdadero/Falso integradas.



\## 2. Formato del Esquema JSON para Quizzes

Cada pregunta dentro de una lección teórica debe estructurarse con este formato:

```json

{

&#x20; "id": "q1",

&#x20; "tipo": "opcion-multiple",

&#x20; "pregunta": "¿Cuál es el objetivo principal de la Normalización en bases de datos?",

&#x20; "opciones": \[

&#x20;   "A) Aumentar la redundancia de datos para acelerar las consultas",

&#x20;   "B) Minimizar la redundancia y evitar anomalías de actualización",

&#x20;   "C) Eliminar por completo el uso de tablas relacionales",

&#x20;   "D) Reemplazar el motor SQL por NoSQL"

&#x20; ],

&#x20; "respuestaCorrecta": 1,

&#x20; "explicacion": "La normalización organiza las tablas para reducir la redundancia y prevenir anomalías de inserción, actualización y borrado."

}

3\. Reglas de Interacción UI/UX

El usuario selecciona una opción y hace clic en "Comprobar respuesta".



El sistema muestra de forma inmediata un indicador visual (verde si acertó, rojo si falló).



Se despliega obligatoriamente la explicación detallada para reforzar el aprendizaje formativo.



El botón de "Siguiente lección" permanece bloqueado hasta que se respondan correctamente las preguntas de la unidad.

