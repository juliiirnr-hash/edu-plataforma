# Design: test-suite-engine

## Context

Ver `proposal.md` (Why). Datos de entrada: `Dataset { schema: string, data: string }` y `TestItem { query, expected }` ya validados por Zod (C-03). Regla dura: validar por resultados. Sin UI en este change: el motor expone API pura + tipos para el LabComponent (3.3).

## Goals / Non-Goals

- Goals: `executeQuery` + `validateResult` testeados, con errores en español y comparación flexible.
- Non-Goals: UI/checklist, Monaco, `TestItem.query` como "ver solución" (decisión del LabComponent), persistencia de intentos, dialectos MySQL/Postgres.

## Decisions

- **`sql.js` (SQLite WASM):** único que cumple la regla dura con semántica SQL real. `alasql` descartado por dialecto propio; evaluador casero descartado por frágil.
- **Una DB en memoria por ejecución (función pura):** `executeQuery` crea DB efímera, aplica schema+data, corre la query, cierra. Sin estado compartido → sin fugas entre tests ni entre usuarios. Costo (init WASM por llamada) aceptable para datasets pedagógicos; si perf preocupa, el LabComponent puede cachear la instancia (fuera de scope).
- **Carga del WASM vía `?url` o `public/` + `locateFile`:** a definir en implementación según qué resuelva Vite 8 sin warnings; fallback documentado en comentarios. Riesgo conocido, no bloqueante.
- **Comparación como multiset de filas normalizadas:** cada fila → mapa ordenado `columna → valor normalizado` (números por valor, strings exactas, `null` preservado); se comparan multisets. Orden de filas y columnas irrelevante por construcción.
- **Errores SQLite → mensajes ES:** mapeo de prefijos (`no such table`, `syntax error`, etc.) a mensajes pedagógicos; el mensaje original se conserva en `details` para debug.
- **`TestItem.query` no se ejecuta en este change:** es la solución de referencia; el LabComponent decidirá si la muestra. El motor solo compara user-result vs `expected`.

## Risks / Trade-offs

- [Risk] WASM ~1MB aumenta bundle inicial → Mitigación: import dinámico (`await import('sql.js')`) solo cuando se abre un laboratorio; el dashboard no lo carga.
- [Risk] Contenido MySQL/Postgres no compatible con SQLite (p. ej. `AUTO_INCREMENT`, tipos propios) → Mitigación: supuesto registrado en proposal; los JSON de contenido usan subconjunto compatible; si un dataset falla al cargar, error descriptivo.
- [Risk] Queries destructivas (`DROP TABLE`) en DB efímera → Mitigación: sin impacto (la DB se descarta); no se restringe el lenguaje a propósito (experimentar es pedagógico).

## Migration Plan

Aditivo: 1 dependencia + 1 servicio + tests. Rollback: desinstalar y borrar el servicio. Sin migración de datos.

## Open Questions

Ninguna.
