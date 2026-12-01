import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getProgress, setCurrentUnit, markUnitComplete, saveExamAttempt, markCourseCompleted, saveFinalExamAttempt } from '../progressService';

function memoryStorage(initial: Record<string, string> = {}) {
  let store: Record<string, string> = { ...initial };
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
}

describe('progressService', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', memoryStorage());
  });

  it('devuelve progreso vacío para un curso sin datos', () => {
    expect(getProgress('bd1-mysql')).toEqual({
      completedUnits: [],
      exams: {},
      completedAt: null,
    });
  });

  it('persiste y restaura la unidad actual (round-trip)', () => {
    setCurrentUnit('bd1-mysql', 'unit-3');
    const progress = getProgress('bd1-mysql');
    expect(progress.currentUnit).toBe('unit-3');
    expect(progress.startedAt).toBeDefined();
  });

  it('marca unidades completadas sin duplicar', () => {
    markUnitComplete('bd1-mysql', 'unit-1');
    markUnitComplete('bd1-mysql', 'unit-1');
    markUnitComplete('bd1-mysql', 'unit-2');
    expect(getProgress('bd1-mysql').completedUnits).toEqual(['unit-1', 'unit-2']);
  });

  it('JSON corrupto vuelve a progreso vacío sin romper', () => {
    vi.stubGlobal('localStorage', memoryStorage({ 'edu-platform-progress': 'no-es-json{{' }));
    expect(getProgress('bd1-mysql').completedUnits).toEqual([]);
    expect(() => setCurrentUnit('bd1-mysql', 'unit-1')).not.toThrow();
  });

  it('storage que lanza no rompe la app', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
      removeItem: () => {},
      clear: () => {},
    });
    expect(getProgress('bd1-mysql').completedUnits).toEqual([]);
    expect(() => setCurrentUnit('bd1-mysql', 'unit-1')).not.toThrow();
    expect(() => markUnitComplete('bd1-mysql', 'unit-1')).not.toThrow();
  });

  it('guarda intento de examen y el reintento lo reemplaza', () => {
    saveExamAttempt('bd1-mysql', 'partial-1', { score: 40, passed: false });
    const first = getProgress('bd1-mysql').exams['partial-1'];
    expect(first.passed).toBe(false);
    expect(first.score).toBe(40);

    saveExamAttempt('bd1-mysql', 'partial-1', { score: 90, passed: true });
    const second = getProgress('bd1-mysql').exams['partial-1'];
    expect(second.passed).toBe(true);
    expect(second.score).toBe(90);
  });

  it('marca curso como completado y guarda timestamp', () => {
    markCourseCompleted('bd1-mysql');
    const progress = getProgress('bd1-mysql');
    expect(progress.completedAt).toBeDefined();
    expect(progress.completedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('guarda intento de examen final', () => {
    saveFinalExamAttempt('bd1-mysql', { score: 85, passed: true });
    const progress = getProgress('bd1-mysql');
    expect(progress.finalExam).toBeDefined();
    expect(progress.finalExam?.passed).toBe(true);
    expect(progress.finalExam?.score).toBe(85);
  });

  it('verifica que todas las unidades están completadas', () => {
    markUnitComplete('bd1-mysql', 'unit-1');
    markUnitComplete('bd1-mysql', 'unit-2');
    markUnitComplete('bd1-mysql', 'unit-3');
    const progress = getProgress('bd1-mysql');
    expect(progress.completedUnits.length).toBe(3);
  });
});
