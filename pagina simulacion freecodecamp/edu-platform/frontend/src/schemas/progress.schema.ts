import { z } from 'zod';

export const PartialExamAttemptSchema = z.object({
  attemptedAt: z.string().datetime(),
  score: z.number().min(0).max(100).optional(),
  passed: z.boolean()
});

export type PartialExamAttempt = z.infer<typeof PartialExamAttemptSchema>;

export const FinalExamAttemptSchema = z.object({
  attemptedAt: z.string().datetime(),
  score: z.number().min(0).max(100),
  passed: z.boolean()
});

export type FinalExamAttempt = z.infer<typeof FinalExamAttemptSchema>;

export const CourseProgressSchema = z.object({
  startedAt: z.string().datetime().optional(),
  completedUnits: z.array(z.string()),
  currentUnit: z.string().optional(),
  exams: z.record(z.string(), PartialExamAttemptSchema),
  finalExam: z.nullish(FinalExamAttemptSchema),
  completedAt: z.string().datetime().nullable()
});

export type CourseProgress = z.infer<typeof CourseProgressSchema>;

export const ProgressSchema = z.object({
  userId: z.string(),
  courses: z.record(z.string(), CourseProgressSchema)
});

export type Progress = z.infer<typeof ProgressSchema>;
