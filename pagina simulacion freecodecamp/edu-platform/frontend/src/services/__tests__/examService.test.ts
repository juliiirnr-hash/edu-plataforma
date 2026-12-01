import { describe, it, expect } from 'vitest';
import { gradeExam } from '../examService';
import type { ExamBlock } from '@/schemas';

const BLOCK: ExamBlock = {
  passingScore: 70,
  questions: [
    {
      type: 'quiz',
      id: 'q1',
      question: '¿Qué es una base de datos?',
      options: [
        { id: 'a', text: 'Una colección organizada de datos', correct: true },
        { id: 'b', text: 'Un archivo de texto', correct: false },
      ],
    },
    {
      type: 'laboratorio',
      id: 'l1',
      question: 'Seleccionar todos los usuarios',
      dataset: {
        schema: 'CREATE TABLE users (id INT, name VARCHAR(100));',
        data: "INSERT INTO users VALUES (1, 'Juan');",
      },
      query: 'SELECT * FROM users',
      expected: [{ id: 1, name: 'Juan' }],
    },
  ],
};

describe('examService - gradeExam', () => {
  it('aprueba con todo correcto (quiz + SQL)', async () => {
    const grade = await gradeExam(BLOCK, {
      quiz: { q1: 'a' },
      sql: { l1: 'SELECT * FROM users' },
    });
    expect(grade.score).toBe(100);
    expect(grade.passed).toBe(true);
    expect(grade.details).toEqual([
      { questionId: 'q1', correct: true },
      { questionId: 'l1', correct: true },
    ]);
  });

  it('desaprueba bajo passingScore con detalle por pregunta', async () => {
    const grade = await gradeExam(BLOCK, {
      quiz: { q1: 'b' },
      sql: { l1: 'SELECT * FROM users WHERE id = 999' },
    });
    expect(grade.score).toBe(0);
    expect(grade.passed).toBe(false);
    expect(grade.details.every((d) => !d.correct)).toBe(true);
  });

  it('SQL con error cuenta como incorrecta sin romper', async () => {
    const grade = await gradeExam(BLOCK, {
      quiz: { q1: 'a' },
      sql: { l1: 'SELEC FROM' },
    });
    expect(grade.score).toBe(50);
    expect(grade.passed).toBe(false);
  });

  it('bloque vacío da 0 sin romper', async () => {
    const grade = await gradeExam({ passingScore: 70, questions: [] }, { quiz: {}, sql: {} });
    expect(grade.score).toBe(0);
    expect(grade.passed).toBe(false);
  });
});
