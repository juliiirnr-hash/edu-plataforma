---
name: session-checkpoint
description: Guarda checkpoint de sesion ante agotamiento de tokens, cierre abrupto o pedido explicito, generando checkpoint.md con estado, archivos, pendientes y prompt de arranque. Usa esta skill siempre que veas alerta de tokens, tengas que cerrar, te pidan guardar estado o retomar en otra sesion/agente, incluso si solo dicen guarda/como veniamos.
---

# Session Checkpoint

Genera `checkpoint.md` para retomar sin perder contexto. No preguntes de mas: si hay senal de corte, genera.

## Cuando activar

Activa cuando:
- Hay alerta de tokens bajos, limite cercano, o sesion inestable, o
- El usuario dice guarda estado, checkpoint, retomamos luego, me quedo sin tokens, se va a cerrar, o
- Hay que pasar el trabajo a otro agente/sesion.

Si no hay `tasks.md`, igual genera con lo inferido de la conversacion y marca pendientes como inferidos.

## Entradas

1. Progreso tecnico de la conversacion actual.
2. Archivos modificados/creados (rutas + Creado/Modificado + 1 linea de proposito).
3. `tasks.md`, `CHANGES.md`, `proposal.md` si existen. Si no existen, dilo y sigue.

## Procedimiento

### 1. Detecta estado en 1 pasada rapida
Resume: change/tarea actual, % estimado, que anda y que falta. No re-leas todo el repo.

### 2. Genera `checkpoint.md` con esta plantilla exacta

Usa SIEMPRE esta plantilla:

```markdown
# Checkpoint de Sesion - [YYYY-MM-DD HH:MM UTC]

## 1. Estado del Change Actual
- **Change / Tarea:** [nombre o ID]
- **Progreso:** [ej 70%. Que anda, que falta, en 2-3 lineas]

## 2. Archivos Modificados / Creados
- `ruta/archivo` (Creado|Modificado) - proposito en 1 linea
- (al menos los tocados en sesion; si no hay, pon `_(sin cambios en disco)_`)

## 3. Proximos Pasos (de tasks.md o inferidos)
- [ ] [tarea exacta pendiente 1]
- [ ] [tarea exacta pendiente 2]

## 4. Prompt de Arranque Rapido para Nueva Sesion
> [1 parrafo copiable: proyecto + change + hecho + siguiente tarea exacta + archivos clave]
```

### 3. Notifica y muestra prompt
Guarda el archivo en raiz del proyecto (o carpeta indicada) como `checkpoint.md`. Informa ruta y pega el prompt de arranque en bloque `>` para copiar.

## Criterios de calidad
- Las 4 secciones presentes, sin omitir.
- Rutas con backticks + estado Creado/Modificado.
- Pendientes accionables, no vagos.
- Prompt de arranque autonomo: otro agente entiende sin leer historial.
- Rapido: no refactoriza ni sigue codificando, solo guarda estado.
