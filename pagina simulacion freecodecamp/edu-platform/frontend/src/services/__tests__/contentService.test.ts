import { describe, it, expect, vi, beforeEach } from 'vitest';
import { loadCourses, loadCourse, loadUnit, clearCache } from '../contentService';

describe('contentService - loadCourses', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    clearCache();
  });

  it('should load and validate courses.json successfully', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRegistry
    });

    const result = await loadCourses();
    expect(result).toEqual(mockRegistry);
    expect(global.fetch).toHaveBeenCalledWith('/courses.json');
  });

  it('should throw error on network failure', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found'
    });

    await expect(loadCourses()).rejects.toThrow('Failed to load courses.json: 404 Not Found');
  });

  it('should throw error on invalid JSON structure', async () => {
    const invalidData = { version: '1.0' }; // missing courses array

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => invalidData
    });

    await expect(loadCourses()).rejects.toThrow(/courses/);
  });
});

describe('contentService - loadCourse', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    clearCache();
  });

  it('should load course from network and cache it', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    const mockCourse = {
      id: 'bd1-mysql',
      title: 'Bases de Datos 1',
      language: 'es',
      difficulty: 'beginner' as const,
      units: [
        {
          id: 'unit-1',
          title: 'Introducción',
          type: 'teorico-quiz' as const,
          order: 1,
          content: {
            type: 'teorico-quiz' as const,
            markdown: 'Test',
            quiz: [
              {
                type: 'quiz' as const,
                id: 'q1',
                question: 'Test?',
                options: [
                  { id: 'a', text: 'Option A', correct: true },
                  { id: 'b', text: 'Option B', correct: false }
                ]
              }
            ]
          }
        }
      ],
      exams: { partial: [], final: { questions: [], passingScore: 70 } }
    };

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRegistry
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCourse
      });

    const result = await loadCourse('bd1-mysql');
    expect(result).toEqual(mockCourse);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should return cached course on second call', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    const mockCourse = {
      id: 'bd1-mysql',
      title: 'Bases de Datos 1',
      language: 'es',
      difficulty: 'beginner' as const,
      units: [
        {
          id: 'unit-1',
          title: 'Introducción',
          type: 'teorico-quiz' as const,
          order: 1,
          content: {
            type: 'teorico-quiz' as const,
            markdown: 'Test',
            quiz: [
              {
                type: 'quiz' as const,
                id: 'q1',
                question: 'Test?',
                options: [
                  { id: 'a', text: 'Option A', correct: true },
                  { id: 'b', text: 'Option B', correct: false }
                ]
              }
            ]
          }
        }
      ],
      exams: { partial: [], final: { questions: [], passingScore: 70 } }
    };

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRegistry
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCourse
      });

    await loadCourse('bd1-mysql');
    const result2 = await loadCourse('bd1-mysql');

    expect(result2).toEqual(mockCourse);
    expect(global.fetch).toHaveBeenCalledTimes(2); // Only first call triggers fetch
  });

  it('should throw error when course not found in registry', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: []
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockRegistry
    });

    await expect(loadCourse('nonexistent')).rejects.toThrow('Course nonexistent not found in registry');
  });

  it('should throw error on invalid course JSON', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    const invalidCourse = {
      id: 'bd1-mysql',
      title: 'Test',
      language: 'es',
      difficulty: 'invalid' as any, // invalid enum value
      units: [
        {
          id: 'unit-1',
          title: 'Test',
          type: 'teorico-quiz' as const,
          order: 1,
          content: {
            type: 'teorico-quiz' as const,
            markdown: 'Test',
            quiz: [
              {
                type: 'quiz' as const,
                id: 'q1',
                question: 'Test?',
                options: [
                  { id: 'a', text: 'Option A', correct: true },
                  { id: 'b', text: 'Option B', correct: false }
                ]
              }
            ]
          }
        }
      ],
      exams: { partial: [], final: { questions: [], passingScore: 70 } }
    };

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRegistry
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => invalidCourse
      });

    await expect(loadCourse('bd1-mysql')).rejects.toThrow();
  });
});

describe('contentService - loadUnit', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
    clearCache();
  });

  it('should load unit from course', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    const mockCourse = {
      id: 'bd1-mysql',
      title: 'Bases de Datos 1',
      language: 'es',
      difficulty: 'beginner' as const,
      units: [
        {
          id: 'unit-1',
          title: 'Introducción',
          type: 'teorico-quiz' as const,
          order: 1,
          content: {
            type: 'teorico-quiz' as const,
            markdown: 'Test',
            quiz: [
              {
                type: 'quiz' as const,
                id: 'q1',
                question: 'Test?',
                options: [
                  { id: 'a', text: 'Option A', correct: true },
                  { id: 'b', text: 'Option B', correct: false }
                ]
              }
            ]
          }
        }
      ],
      exams: { partial: [], final: { questions: [], passingScore: 70 } }
    };

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRegistry
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCourse
      });

    const result = await loadUnit('bd1-mysql', 'unit-1');
    expect(result.id).toBe('unit-1');
    expect(result.title).toBe('Introducción');
  });

  it('should throw error when unit not found', async () => {
    const mockRegistry = {
      version: '1.0',
      courses: [
        {
          id: 'bd1-mysql',
          file: '/content/bd1-mysql.json',
          title: 'Bases de Datos 1',
          category: 'Bases de Datos',
          level: 'beginner' as const,
          publishedAt: '2026-10-08'
        }
      ]
    };

    const mockCourse = {
      id: 'bd1-mysql',
      title: 'Bases de Datos 1',
      language: 'es',
      difficulty: 'beginner' as const,
      units: [
        {
          id: 'unit-1',
          title: 'Introducción',
          type: 'teorico-quiz' as const,
          order: 1,
          content: {
            type: 'teorico-quiz' as const,
            markdown: 'Test',
            quiz: [
              {
                type: 'quiz' as const,
                id: 'q1',
                question: 'Test?',
                options: [
                  { id: 'a', text: 'Option A', correct: true },
                  { id: 'b', text: 'Option B', correct: false }
                ]
              }
            ]
          }
        }
      ],
      exams: { partial: [], final: { questions: [], passingScore: 70 } }
    };

    (global.fetch as any)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockRegistry
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockCourse
      });

    await expect(loadUnit('bd1-mysql', 'nonexistent')).rejects.toThrow('Unit nonexistent not found in course bd1-mysql');
  });
});
