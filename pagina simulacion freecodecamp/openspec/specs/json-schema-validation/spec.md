# json-schema-validation Specification

## Purpose

Valida datos JSON en runtime con Zod para asegurar type safety y prevenir errores silenciosos en contenido de cursos, unidades, exámenes y progreso de usuario.

## Requirements

### Requirement: Course data validation
The system SHALL validate course JSON data against a defined schema before use in the application.

#### Scenario: Valid course data passes validation
- **WHEN** course JSON contains all required fields with correct types
- **THEN** validation succeeds and returns typed Course object
- **AND** no error is thrown

#### Scenario: Invalid course data fails validation
- **WHEN** course JSON is missing required fields (id, title, units)
- **THEN** validation fails with descriptive error
- **AND** error indicates which field is invalid
- **AND** typed Course object is not returned

#### Scenario: Course with invalid difficulty enum fails
- **WHEN** course JSON has difficulty value not in ['beginner', 'intermediate', 'advanced']
- **THEN** validation fails with enum validation error
- **AND** error indicates invalid enum value

### Requirement: Unit content discriminated union validation
The system SHALL validate unit content based on type (teorico-quiz or laboratorio) using discriminated union.

#### Scenario: Teorico-quiz unit with quiz data passes
- **WHEN** unit type is 'teorico-quiz' and content includes markdown and quiz array
- **THEN** validation succeeds
- **AND** quiz array items conform to QuizItemSchema

#### Scenario: Laboratorio unit with dataset and test suite passes
- **WHEN** unit type is 'laboratorio' and content includes markdown, dataset, and testSuite
- **THEN** validation succeeds
- **AND** dataset conforms to DatasetSchema
- **AND** testSuite items conform to TestItemSchema

#### Scenario: Unit with mismatched type and content fails
- **WHEN** unit type is 'teorico-quiz' but content includes dataset field
- **THEN** validation fails
- **AND** error indicates discriminated union mismatch

### Requirement: Quiz item validation with type field
The system SHALL validate quiz items including a type field for discriminated union in exam questions.

#### Scenario: Quiz item with type field passes
- **WHEN** quiz item includes type: 'quiz', question text, and options array
- **THEN** validation succeeds
- **AND** options array has at least 2 items
- **AND** each option has id, text, and correct boolean

#### Scenario: Quiz item without type field fails
- **WHEN** quiz item is missing type field
- **THEN** validation fails
- **AND** error indicates missing required field

#### Scenario: Quiz item with single option fails
- **WHEN** quiz item options array has fewer than 2 items
- **THEN** validation fails
- **AND** error indicates minimum constraint violation

### Requirement: Dataset validation
The system SHALL validate dataset structure for laboratory units.

#### Scenario: Dataset with schema and data passes
- **WHEN** dataset includes schema string (SQL CREATE) and data string (SQL INSERT)
- **THEN** validation succeeds

#### Scenario: Dataset missing schema fails
- **WHEN** dataset is missing schema field
- **THEN** validation fails
- **AND** error indicates missing required field

### Requirement: Test item validation
The system SHALL validate test suite items for laboratory units.

#### Scenario: Test item with expected results passes
- **WHEN** test item includes description, query, and expected array
- **THEN** validation succeeds
- **AND** expected array contains result row objects

#### Scenario: Test item without expected results fails
- **WHEN** test item is missing expected array
- **THEN** validation fails
- **AND** error indicates missing required field

### Requirement: Exam validation with mixed question types
The system SHALL validate exam questions using discriminated union for quiz and laboratorio types.

#### Scenario: Exam with quiz questions passes
- **WHEN** exam question type is 'quiz' and conforms to QuizItemSchema
- **THEN** validation succeeds

#### Scenario: Exam with laboratorio questions passes
- **WHEN** exam question type is 'laboratorio' and includes dataset, query, expected
- **THEN** validation succeeds

#### Scenario: Exam with invalid question type fails
- **WHEN** exam question type is neither 'quiz' nor 'laboratorio'
- **THEN** validation fails
- **AND** error indicates invalid discriminated union value

### Requirement: Progress validation with optional final exam
The system SHALL validate progress data where final exam is optional (nullish).

#### Scenario: Progress without final exam passes
- **WHEN** progress has null or undefined finalExam field
- **THEN** validation succeeds

#### Scenario: Progress with completed final exam passes
- **WHEN** progress has finalExam with attemptedAt, score, and passed fields
- **THEN** validation succeeds
- **AND** attemptedAt is valid datetime string
- **AND** score is between 0 and 100

#### Scenario: Progress with partial final exam data fails
- **WHEN** progress has finalExam with attemptedAt but missing score
- **THEN** validation fails
- **AND** error indicates missing required field

### Requirement: TypeScript type derivation
The system SHALL derive TypeScript types from Zod schemas for use in application code.

#### Scenario: Course type derived from schema
- **WHEN** CourseSchema is defined with Zod
- **THEN** Course type is derived using z.infer<>
- **AND** type includes all fields and nested structures from schema

#### Scenario: Unit type derived from discriminated union
- **WHEN** UnitSchema uses discriminated union
- **THEN** Unit type includes correct TypeScript union
- **AND** type is type-safe for teorico-quiz and laboratorio variants

### Requirement: Validation helper functions
The system SHALL provide helper functions to validate data and return typed objects.

#### Scenario: validateCourse returns typed Course
- **WHEN** validateCourse is called with valid course data
- **THEN** function returns Course type
- **AND** TypeScript recognizes return type as Course

#### Scenario: validateCourse throws on invalid data
- **WHEN** validateCourse is called with invalid course data
- **THEN** function throws ZodError
- **AND** error includes validation details

#### Scenario: validateProgress returns typed Progress
- **WHEN** validateProgress is called with valid progress data
- **THEN** function returns Progress type
- **AND** TypeScript recognizes return type as Progress

### Requirement: Validation error handling
The system SHALL provide clear error messages when validation fails.

#### Scenario: Missing required field error
- **WHEN** validation fails due to missing required field
- **THEN** error message indicates which field is missing
- **AND** error includes path to invalid field

#### Scenario: Type mismatch error
- **WHEN** validation fails due to incorrect type
- **THEN** error message indicates expected vs received type
- **AND** error includes path to invalid field

#### Scenario: Enum validation error
- **WHEN** validation fails due to invalid enum value
- **THEN** error message indicates valid enum options
- **AND** error includes invalid value received
