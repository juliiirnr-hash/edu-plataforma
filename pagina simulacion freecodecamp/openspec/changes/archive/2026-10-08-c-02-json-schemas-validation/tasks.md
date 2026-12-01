# Tasks

## 1. Setup

- [x] 1.1 Create `src/schemas/` directory structure and verify directories exist: `src/schemas/`, `src/schemas/course.schema.ts`, `src/schemas/unit.schema.ts`, `src/schemas/progress.schema.ts`, `src/schemas/index.ts`
- [x] 1.2 Verify Zod dependency is installed and import works by adding `import { z } from 'zod'` to `src/schemas/course.schema.ts` and running TypeScript compiler with no errors

## 2. Course Schema Implementation

- [x] 2.1 Define `QuizItemSchema` with type field, id, question, options array (min 2), and optional explanation, and verify TypeScript compiles without errors
- [x] 2.2 Define `DatasetSchema` with schema and data string fields, and verify TypeScript compiles without errors
- [x] 2.3 Define `LabQuestionSchema` with type, id, question, dataset, query, and expected fields, and verify TypeScript compiles without errors
- [x] 2.4 Define `ExamBlockSchema` with discriminated union for quiz and lab questions, and passingScore (0-100, default 70), and verify TypeScript compiles without errors
- [x] 2.5 Define `ExamSchema` with partial array and final object using ExamBlockSchema, and verify TypeScript compiles without errors
- [x] 2.6 Define `UnitSchema` with discriminated union for teorico-quiz (markdown + quiz) and laboratorio (markdown + dataset + testSuite), and verify TypeScript compiles without errors
- [x] 2.7 Define `CourseSchema` with id, title, description, language (default 'es'), difficulty enum, estimatedHours, author, units array (min 1), and exams, and verify TypeScript compiles without errors
- [x] 2.8 Derive TypeScript types with `z.infer<>` for all course-related schemas (Course, Unit, QuizItem, Dataset, LabQuestion, Exam, ExamBlock), and verify types are exported from `src/schemas/course.schema.ts`

## 3. Unit Schema Implementation

- [x] 3.1 Define `TestItemSchema` with id, description, query, and expected array, and verify TypeScript compiles without errors
- [x] 3.2 Export `TestItemSchema` and derived type from `src/schemas/unit.schema.ts`, and verify TypeScript compiles without errors

## 4. Progress Schema Implementation

- [x] 4.1 Define `PartialExamAttemptSchema` with attemptedAt (datetime), score (0-100, optional), and passed boolean, and verify TypeScript compiles without errors
- [x] 4.2 Define `FinalExamAttemptSchema` with attemptedAt (datetime), score (0-100), and passed boolean, and verify TypeScript compiles without errors
- [x] 4.3 Define `CourseProgressSchema` with startedAt (datetime optional), completedUnits (string array), currentUnit (string optional), exams (record of PartialExamAttemptSchema), finalExam (nullish FinalExamAttemptSchema), and completedAt (datetime nullable), and verify TypeScript compiles without errors
- [x] 4.4 Define `ProgressSchema` with userId and courses (record of CourseProgressSchema), and verify TypeScript compiles without errors
- [x] 4.5 Derive TypeScript types with `z.infer<>` for all progress-related schemas (Progress, CourseProgress, PartialExamAttempt, FinalExamAttempt), and verify types are exported from `src/schemas/progress.schema.ts`

## 5. Index File and Helper Functions

- [x] 5.1 Create `src/schemas/index.ts` and export all schemas (CourseSchema, UnitSchema, QuizItemSchema, DatasetSchema, TestItemSchema, ExamSchema, ProgressSchema) and derived types, and verify all exports are accessible
- [x] 5.2 Implement `validateCourse(data: unknown): Course` function that calls CourseSchema.parse(data), and verify function returns Course type when called with valid data
- [x] 5.3 Implement `validateProgress(data: unknown): Progress` function that calls ProgressSchema.parse(data), and verify function returns Progress type when called with valid data
- [x] 5.4 Export helper functions from `src/schemas/index.ts`, and verify functions are accessible

## 6. Tests

- [x] 6.1 Create test file `src/schemas/__tests__/course.schema.test.ts` and write test for valid course data passing validation, and verify test passes
- [x] 6.2 Write test for invalid course data (missing required fields) failing validation with descriptive error, and verify test passes
- [x] 6.3 Write test for course with invalid difficulty enum failing validation, and verify test passes
- [x] 6.4 Write test for teorico-quiz unit with quiz data passing validation, and verify test passes
- [x] 6.5 Write test for laboratorio unit with dataset and test suite passing validation, and verify test passes
- [x] 6.6 Write test for unit with mismatched type and content failing validation, and verify test passes
- [x] 6.7 Write test for quiz item with type field passing validation, and verify test passes
- [x] 6.8 Write test for quiz item without type field failing validation, and verify test passes
- [x] 6.9 Write test for quiz item with single option failing validation, and verify test passes
- [x] 6.10 Write test for dataset with schema and data passing validation, and verify test passes
- [x] 6.11 Write test for dataset missing schema failing validation, and verify test passes
- [x] 6.12 Write test for test item with expected results passing validation, and verify test passes
- [x] 6.13 Write test for test item without expected results failing validation, and verify test passes
- [x] 6.14 Write test for exam with quiz questions passing validation, and verify test passes
- [x] 6.15 Write test for exam with laboratorio questions passing validation, and verify test passes
- [x] 6.16 Write test for exam with invalid question type failing validation, and verify test passes
- [x] 6.17 Write test for progress without final exam passing validation, and verify test passes
- [x] 6.18 Write test for progress with completed final exam passing validation, and verify test passes
- [x] 6.19 Write test for progress with partial final exam data failing validation, and verify test passes
- [x] 6.20 Write test for validateCourse helper returning typed Course, and verify test passes
- [x] 6.21 Write test for validateCourse throwing ZodError on invalid data, and verify test passes
- [x] 6.22 Write test for validateProgress helper returning typed Progress, and verify test passes
- [x] 6.23 Run all tests with test runner and verify all tests pass

## 7. Verification

- [x] 7.1 Run TypeScript compiler on entire project and verify no type errors
- [x] 7.2 Verify all schemas and types are exported from `src/schemas/index.ts` by importing them in a test file
- [x] 7.3 Verify helper functions work correctly by calling them with sample valid and invalid data in a test
