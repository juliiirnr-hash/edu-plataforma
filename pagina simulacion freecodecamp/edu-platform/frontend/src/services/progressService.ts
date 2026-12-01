import { ProgressSchema, type CourseProgress, type Progress } from '@/schemas';

export interface ExamAttemptInput {
  score?: number;
  passed: boolean;
}

const STORAGE_KEY = 'edu-platform-progress';
const LOCAL_USER_ID = 'local';

function emptyCourseProgress(): CourseProgress {
  return {
    completedUnits: [],
    exams: {},
    completedAt: null,
  };
}

function readStored(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { userId: LOCAL_USER_ID, courses: {} };
    }
    return ProgressSchema.parse(JSON.parse(raw));
  } catch {
    return { userId: LOCAL_USER_ID, courses: {} };
  }
}

function writeStored(progress: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage no disponible (modo privado, cuota llena): la app sigue con datos de sesión.
  }
}

export function getProgress(courseId: string): CourseProgress {
  const stored = readStored();
  return stored.courses[courseId] ?? emptyCourseProgress();
}

export function setCurrentUnit(courseId: string, unitId: string): void {
  const stored = readStored();
  const current = stored.courses[courseId] ?? emptyCourseProgress();
  writeStored({
    ...stored,
    courses: {
      ...stored.courses,
      [courseId]: {
        ...current,
        currentUnit: unitId,
        startedAt: current.startedAt ?? new Date().toISOString(),
      },
    },
  });
}

export function markUnitComplete(courseId: string, unitId: string): void {
  const stored = readStored();
  const current = stored.courses[courseId] ?? emptyCourseProgress();
  if (current.completedUnits.includes(unitId)) {
    return;
  }
  writeStored({
    ...stored,
    courses: {
      ...stored.courses,
      [courseId]: {
        ...current,
        completedUnits: [...current.completedUnits, unitId],
      },
    },
  });
}

export function saveExamAttempt(courseId: string, examId: string, attempt: ExamAttemptInput): void {
  const stored = readStored();
  const current = stored.courses[courseId] ?? emptyCourseProgress();
  writeStored({
    ...stored,
    courses: {
      ...stored.courses,
      [courseId]: {
        ...current,
        exams: {
          ...current.exams,
          [examId]: {
            attemptedAt: new Date().toISOString(),
            ...attempt,
          },
        },
      },
    },
  });
}

export function markCourseCompleted(courseId: string): void {
  const stored = readStored();
  const current = stored.courses[courseId] ?? emptyCourseProgress();
  writeStored({
    ...stored,
    courses: {
      ...stored.courses,
      [courseId]: {
        ...current,
        completedAt: new Date().toISOString(),
      },
    },
  });
}

export function saveFinalExamAttempt(courseId: string, attempt: { score: number; passed: boolean }): void {
  const stored = readStored();
  const current = stored.courses[courseId] ?? emptyCourseProgress();
  writeStored({
    ...stored,
    courses: {
      ...stored.courses,
      [courseId]: {
        ...current,
        finalExam: {
          attemptedAt: new Date().toISOString(),
          ...attempt,
        },
      },
    },
  });
}
