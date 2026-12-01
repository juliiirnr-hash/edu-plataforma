// Course schemas
export {
  CourseSchema,
  CourseRegistrySchema,
  QuizItemSchema,
  DatasetSchema,
  LabQuestionSchema,
  ExamBlockSchema,
  ExamSchema,
  TestItemSchema,
  UnitSchema
} from './course.schema';

export type {
  Course,
  CourseRegistry,
  QuizItem,
  Dataset,
  LabQuestion,
  ExamBlock,
  Exam,
  TestItem,
  Unit
} from './course.schema';

// Progress schemas
export {
  ProgressSchema,
  PartialExamAttemptSchema,
  FinalExamAttemptSchema,
  CourseProgressSchema
} from './progress.schema';

export type {
  Progress,
  PartialExamAttempt,
  FinalExamAttempt,
  CourseProgress
} from './progress.schema';

// Validation helper functions
import { CourseSchema, type Course } from './course.schema';
import { ProgressSchema, type Progress } from './progress.schema';

export function validateCourse(data: unknown): Course {
  return CourseSchema.parse(data);
}

export function validateProgress(data: unknown): Progress {
  return ProgressSchema.parse(data);
}
