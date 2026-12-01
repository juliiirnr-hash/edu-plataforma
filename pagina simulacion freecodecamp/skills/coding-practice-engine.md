Editor, test suite en tiempo real y validación por patrones/mini-motor.\*



```markdown

\# Skill: Motor de Diseño de Prácticas y Laboratorios de Código



\## 1. Estructura del Laboratorio de Código

Las unidades de tipo `"laboratorio"` están diseñadas para la aplicación práctica (ej. consultas SQL, scripts, etc.):

\- \*\*Panel Izquierdo:\*\* Consigna clara, contexto del dataset utilizado (ej. esquema de tablas `clientes`, `pedidos`, etc.) y el \*\*Test Suite (Lista de requisitos en tiempo real)\*\*.

\- \*\*Panel Derecho:\*\* Editor de código integrado (`@monaco-editor/react`) con soporte para sintaxis y autocompletado, acompañado de una consola inferior de resultados.



\## 2. Formato del Esquema JSON para Laboratorios

Cada paso de un laboratorio debe validar el código del usuario de forma dinámica:

```json

{

&#x20; "titulo": "Consultas Básicas con SELECT",

&#x20; "codigoInicial": "-- Escribe tu consulta aquí\\nSELECT ",

&#x20; "datos": "clientes\_pedidos",

&#x20; "pasos": \[

&#x20;   {

&#x20;     "id": "step-1",

&#x20;     "consigna": "Selecciona todas las columnas de la tabla `clientes`.",

&#x20;     "validacion": {

&#x20;       "tipo": "patron",

&#x20;       "reglas": \[

&#x20;         "select\\\\s+\\\\\*",

&#x20;         "from\\\\s+clientes"

&#x20;       ],

&#x20;       "prohibidas": \["drop", "truncate"]

&#x20;     },

&#x20;     "salidaEsperada": "Query OK, filas devueltas correctamente.",

&#x20;     "pista": "Recuerda usar la sentencia SELECT seguida de un asterisco (\*) para todo.",

&#x20;     "errorComun": "Te olvidaste de especificar la tabla usando la cláusula FROM."

&#x20;   }

&#x20; ]

}

3\. Reglas del Test Suite en Tiempo Real

Debajo de la consigna, el usuario debe ver un checklist con el estado de cada validación (ej. \[x] Usa SELECT, \[ ] Filtra por la tabla correcta).



Al hacer clic en "Ejecutar Pruebas", el motor evalúa las reglas por expresiones regulares o análisis sintáctico.



Si una prueba falla, el sistema muestra un mensaje orientador amigable (nunca un simple "Incorrecto"), detallando la pista o el error común definido en el JSON.





\---



¿Quieres que guardemos estas dos definiciones como tus nuevas skills en el sistema para que OpenCode las consulte automáticamente cuando trabaje en los módulos de teoría y práctica?

