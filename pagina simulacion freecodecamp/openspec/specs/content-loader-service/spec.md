# content-loader-service Specification

## Purpose

Provides runtime loading, validation, and caching of course content from JSON files, enabling UI components to access typed course data through a centralized service.

## Requirements

### Requirement: Load course registry
The system SHALL load the course registry file (courses.json) from the public directory and return a validated CourseRegistry object.

#### Scenario: Successful registry load
- **WHEN** courses.json is fetched from the public directory
- **THEN** the system returns a CourseRegistry object with all course metadata
- **AND** the registry is validated against the CourseRegistrySchema

#### Scenario: Registry file not found
- **WHEN** courses.json does not exist in the public directory
- **THEN** the system throws an error indicating the file is missing
- **AND** no CourseRegistry object is returned

#### Scenario: Invalid registry structure
- **WHEN** courses.json contains invalid JSON or missing required fields
- **THEN** the system throws a validation error with descriptive message
- **AND** the error indicates which field is invalid

### Requirement: Load individual course by ID
The system SHALL load an individual course JSON file by ID, validate it with Zod, and return a typed Course object.

#### Scenario: Course load from cache
- **WHEN** a course with the given ID is already in the in-memory cache
- **THEN** the system returns the cached Course object immediately
- **AND** no network request is made

#### Scenario: Course load from network
- **WHEN** a course with the given ID is not in the cache
- **THEN** the system fetches the course JSON file from the configured path
- **AND** validates the content against CourseSchema
- **AND** caches the validated Course object for subsequent requests
- **AND** returns the Course object

#### Scenario: Course not found in registry
- **WHEN** the requested course ID does not exist in the course registry
- **THEN** the system throws an error indicating the course is not found
- **AND** no network request is made

#### Scenario: Invalid course JSON
- **WHEN** the course JSON file fails Zod validation
- **THEN** the system throws a validation error with details
- **AND** the error includes the path to the invalid field
- **AND** the Course object is not cached

### Requirement: Load specific unit from course
The system SHALL load a specific unit from a course by course ID and unit ID, returning a typed Unit object.

#### Scenario: Unit load from cached course
- **WHEN** the parent course is already cached in memory
- **THEN** the system retrieves the unit from the cached Course object
- **AND** returns the Unit object without network request

#### Scenario: Unit load triggers course load
- **WHEN** the parent course is not cached
- **THEN** the system loads the course using loadCourse
- **AND** retrieves the unit from the loaded Course object
- **AND** returns the Unit object

#### Scenario: Unit not found in course
- **WHEN** the requested unit ID does not exist in the course
- **THEN** the system throws an error indicating the unit is not found
- **AND** the error includes both course ID and unit ID

### Requirement: In-memory cache by session
The system SHALL cache loaded Course objects in memory for the duration of the browser session.

#### Scenario: Cache persists across component loads
- **WHEN** a course is loaded once
- **THEN** subsequent calls to loadCourse with the same ID return from cache
- **AND** the cache persists until the page is refreshed or closed

#### Scenario: Cache clears on session end
- **WHEN** the user refreshes the page or closes the browser
- **THEN** the in-memory cache is cleared
- **AND** subsequent requests reload courses from network

### Requirement: Zod validation integration
The system SHALL validate all loaded JSON content using Zod schemas before returning typed objects.

#### Scenario: Course validation passes
- **WHEN** course JSON conforms to CourseSchema
- **THEN** the system returns a typed Course object
- **AND** TypeScript recognizes the return type as Course

#### Scenario: Course validation fails
- **WHEN** course JSON violates CourseSchema constraints
- **THEN** the system throws a ZodError
- **AND** the error includes validation details and field paths

#### Scenario: Unit discriminated union validation
- **WHEN** a unit type is 'teorico-quiz' and content includes quiz array
- **THEN** validation succeeds
- **AND** the Unit type is correctly inferred as TeoricoQuizUnit

#### Scenario: Unit type mismatch validation
- **WHEN** a unit type is 'laboratorio' but content includes quiz field instead of dataset
- **THEN** validation fails with discriminated union error
- **AND** the error indicates the type/content mismatch

### Requirement: Error handling with descriptive messages
The system SHALL provide clear error messages when loading or validation fails.

#### Scenario: Network error during fetch
- **WHEN** a network request fails (offline, server error)
- **THEN** the system throws an error with network failure indication
- **AND** the error message includes the requested URL

#### Scenario: Missing required field error
- **WHEN** validation fails due to missing required field
- **THEN** the error message indicates which field is missing
- **AND** the error includes the full path to the invalid field

#### Scenario: Type mismatch error
- **WHEN** validation fails due to incorrect type
- **THEN** the error message indicates expected vs received type
- **AND** the error includes the path to the invalid field
