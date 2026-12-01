import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  executeQuery,
  validateResult,
  SqlEngineError,
  type QueryResult,
} from '../testSuiteEngine';
import type { Dataset } from '@/schemas';

const USERS: Dataset = {
  schema: 'CREATE TABLE users (id INT, name VARCHAR(100));',
  data: "INSERT INTO users VALUES (1, 'Juan'); INSERT INTO users VALUES (2, 'Ana');",
};

describe('testSuiteEngine - executeQuery', () => {
  it('devuelve las filas insertadas', async () => {
    const result = await executeQuery('SELECT * FROM users', USERS);
    expect(result.columns).toEqual(['id', 'name']);
    expect(result.rows).toEqual([
      { id: 1, name: 'Juan' },
      { id: 2, name: 'Ana' },
    ]);
  });

  it('soporta WHERE y JOIN', async () => {
    const dataset: Dataset = {
      schema:
        'CREATE TABLE a (id INT, b_id INT); CREATE TABLE b (id INT, v VARCHAR(10));',
      data: "INSERT INTO a VALUES (1, 10); INSERT INTO b VALUES (10, 'x');",
    };
    const result = await executeQuery(
      'SELECT a.id, b.v FROM a JOIN b ON a.b_id = b.id WHERE a.id = 1',
      dataset
    );
    expect(result.rows).toEqual([{ id: 1, v: 'x' }]);
  });

  it('devuelve set vacío sin filas', async () => {
    const result = await executeQuery('SELECT * FROM users WHERE id = 999', USERS);
    expect(result.rows).toEqual([]);
  });

  it('sintaxis inválida da mensaje en español y no rompe la siguiente ejecución', async () => {
    const err = await executeQuery('SELEC FROM', USERS).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(SqlEngineError);
    expect((err as SqlEngineError).message).toMatch(/sintaxis/i);
    expect((err as SqlEngineError).details.length).toBeGreaterThan(0);

    const ok = await executeQuery('SELECT * FROM users', USERS);
    expect(ok.rows).toHaveLength(2);
  });

  it('tabla inexistente da mensaje claro', async () => {
    const err = await executeQuery('SELECT * FROM missing', USERS).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(SqlEngineError);
    expect((err as SqlEngineError).message).toContain('missing');
  });
});

describe('testSuiteEngine - validateResult', () => {
  const expected = [
    { id: 1, name: 'Juan' },
    { id: 2, name: 'Ana' },
  ];

  it('pasa con filas y columnas en distinto orden', () => {
    const actual = [
      { name: 'Ana', id: 2 },
      { name: 'Juan', id: 1 },
    ];
    expect(validateResult(actual, expected).passed).toBe(true);
  });

  it('no pasa con fila faltante e informa cuál', () => {
    const diff = validateResult([{ id: 1, name: 'Juan' }], expected);
    expect(diff.passed).toBe(false);
    expect(diff.missing).toEqual([{ id: 2, name: 'Ana' }]);
    expect(diff.extra).toEqual([]);
  });

  it('no pasa con fila sobrante e informa cuál', () => {
    const actual = [...expected, { id: 3, name: 'Sol' }];
    const diff = validateResult(actual, expected);
    expect(diff.passed).toBe(false);
    expect(diff.extra).toEqual([{ id: 3, name: 'Sol' }]);
  });

  it('respeta duplicados (multiset)', () => {
    expect(validateResult([expected[0]], [expected[0], expected[0]]).passed).toBe(false);
  });
});

describe('testSuiteEngine - suite real bd2', () => {
  it('test-1 pasa end-to-end desde el JSON del curso', async () => {
    const course = JSON.parse(
      readFileSync('public/content/bd2-postgres-nosql.json', 'utf-8')
    ) as {
      units: { content: { dataset: Dataset; testSuite: { query: string; expected: Record<string, unknown>[] }[] } }[];
    };
    const unit = course.units[0];
    for (const test of unit.content.testSuite) {
      const actual: QueryResult = await executeQuery(test.query, unit.content.dataset);
      expect(validateResult(actual.rows, test.expected).passed).toBe(true);
    }
  });
});
