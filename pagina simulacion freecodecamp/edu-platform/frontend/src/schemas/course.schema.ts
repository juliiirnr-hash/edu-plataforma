import { z } from 'zod';

export const QuizItemSchema = z.object({
  type: z.literal('quiz'),
  id: z.string().min(1),
  question: z.string().min(1),
  options: z.array(
    z.object({
      id: z.string().min(1),
      text: z.string().min(1),
      correct: z.boolean()
    })
  ).min(2),
  explanation: z.string().optional()
});

export type QuizItem = z.infer<typeof QuizItemSchema>;

export const DatasetSchema = z.object({
  schema: z.string(),
  data: z.string()
});

export type Dataset = z.infer<typeof DatasetSchema>;

export const LabQuestionSchema = z.object({
  type: z.literal('laboratorio'),
  id: z.string().min(1),
  question: z.string().min(1),
  dataset: DatasetSchema,
  query: z.string(),
  expected: z.array(z.record(z.string(), z.any()))
});

export type LabQuestion = z.infer<typeof LabQuestionSchema>;

export const ExamBlockSchema = z.object({
  questions: z.array(z.discriminatedUnion('type', [
    QuizItemSchema,
    LabQuestionSchema
  ])),
  passingScore: z.number().min(0).max(100).default(70)
});

export type ExamBlock = z.infer<typeof ExamBlockSchema>;

export const ExamSchema = z.object({
  partial: z.array(ExamBlockSchema),
  final: ExamBlockSchema
});

export type Exam = z.infer<typeof ExamSchema>;

export const TestItemSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(1),
  query: z.string(),
  expected: z.array(z.record(z.string(), z.any()))
});

export type TestItem = z.infer<typeof TestItemSchema>;

export const UnitSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: z.enum(['teorico-quiz', 'laboratorio']),
  order: z.number().int().positive(),
  content: z.discriminatedUnion('type', [
    z.object({
      type: z.literal('teorico-quiz'),
      markdown: z.string(),
      quiz: z.array(QuizItemSchema)
    }),
    z.object({
      type: z.literal('laboratorio'),
      markdown: z.string(),
      dataset: DatasetSchema,
      testSuite: z.array(TestItemSchema)
    })
  ])
});

export type Unit = z.infer<typeof UnitSchema>;

export const CourseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  language: z.string().default('es'),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  estimatedHours: z.number().min(1).optional(),
  author: z.string().optional(),
  units: z.array(UnitSchema).min(1),
  exams: ExamSchema
});

export type Course = z.infer<typeof CourseSchema>;

export const CourseRegistrySchema = z.object({
  version: z.string(),
  courses: z.array(
    z.object({
      id: z.string().min(1),
      file: z.string().min(1),
      title: z.string().min(1),
      description: z.string().optional(),
      category: z.string().optional(),
      level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
      estimatedHours: z.number().min(1).optional(),
      publishedAt: z.string()
    })
  )
});

export type CourseRegistry = z.infer<typeof CourseRegistrySchema>;
