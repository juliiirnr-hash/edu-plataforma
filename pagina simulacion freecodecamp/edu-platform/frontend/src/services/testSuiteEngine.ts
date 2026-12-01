import type { Dataset } from '@/schemas';

export interface QueryResult {
  columns: string[];
  rows: Record<string, unknown>[];
}

export interface ValidationDiff {
  passed: boolean;
  missing: Record<string, unknown>[];
  extra: Record<string, unknown>[];
}

export class SqlEngineError extends Error {
  details: string;

  constructor(message: string, details: string) {
    super(message);
    this.name = 'SqlEngineError';
    this.details = details;
  }
}

type SqlJsModule = typeof import('sql.js');
type SqlJs = Awaited<ReturnType<SqlJsModule>>;

let sqlPromise: Promise<SqlJs> | null = null;

async function getSQL(): Promise<SqlJs> {
  if (!sqlPromise) {
    sqlPromise = (async () => {
      const { default: initSqlJs } = await import('sql.js');
      if (typeof window === 'undefined') {
        // Node/vitest: sql.js resuelve su WASM junto a su dist por default.
        return initSqlJs();
      }
      const { default: wasmUrl } = await import('sql.js/dist/sql-wasm.wasm?url');
      return initSqlJs({ locateFile: () => wasmUrl });
    })();
  }
  return sqlPromise;
}

function friendlyMessage(raw: string): string {
  const noTable = raw.match(/no such table: (\S+)/i);
  if (noTable) {
    return `La tabla "${noTable[1]}" no existe en el dataset de esta unidad.`;
  }
  if (/no such column/i.test(raw)) {
    return `Una columna no existe en la tabla. Revisá los nombres de columna del dataset.`;
  }
  if (/syntax error/i.test(raw)) {
    return `Error de sintaxis SQL. Revisá comas, paréntesis y palabras clave cerca del error.`;
  }
  return `Error al ejecutar la consulta.`;
}

export async function executeQuery(sql: string, dataset: Dataset): Promise<QueryResult> {
  const SQL = await getSQL();
  const db = new SQL.Database();
  try {
    db.exec(dataset.schema);
    if (dataset.data.trim().length > 0) {
      db.exec(dataset.data);
    }
    const results = db.exec(sql);
    if (results.length === 0) {
      return { columns: [], rows: [] };
    }
    const { columns, values } = results[0];
    return {
      columns,
      rows: values.map((row) =>
        Object.fromEntries(columns.map((col, i) => [col, row[i] as unknown]))
      ),
    };
  } catch (e: unknown) {
    const raw = e instanceof Error ? e.message : String(e);
    throw new SqlEngineError(friendlyMessage(raw), raw);
  } finally {
    db.close();
  }
}

function canonicalRow(row: Record<string, unknown>): string {
  const normalized: Record<string, unknown> = {};
  for (const key of Object.keys(row).sort()) {
    normalized[key] = row[key];
  }
  return JSON.stringify(normalized);
}

export function validateResult(
  actual: Record<string, unknown>[],
  expected: Record<string, unknown>[]
): ValidationDiff {
  const actualCounts = new Map<string, { count: number; row: Record<string, unknown> }>();
  for (const row of actual) {
    const key = canonicalRow(row);
    const entry = actualCounts.get(key);
    if (entry) {
      entry.count += 1;
    } else {
      actualCounts.set(key, { count: 1, row });
    }
  }

  const missing: Record<string, unknown>[] = [];
  for (const row of expected) {
    const key = canonicalRow(row);
    const entry = actualCounts.get(key);
    if (entry && entry.count > 0) {
      entry.count -= 1;
    } else {
      missing.push(row);
    }
  }

  const extra: Record<string, unknown>[] = [];
  for (const { count, row } of actualCounts.values()) {
    for (let i = 0; i < count; i++) {
      extra.push(row);
    }
  }

  return { passed: missing.length === 0 && extra.length === 0, missing, extra };
}
