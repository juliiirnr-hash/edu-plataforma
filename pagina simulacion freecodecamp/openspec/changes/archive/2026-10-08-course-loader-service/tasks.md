# Tasks

## 1. Schema Extension

- [x] 1.1 Define CourseRegistrySchema in src/schemas/course.schema.ts with version field and courses array containing id, file, title, category, level, and publishedAt fields, and verify the schema compiles without TypeScript errors
- [x] 1.2 Export CourseRegistry type from src/schemas/index.ts and verify the type is available for import

## 2. File Structure Setup

- [x] 2.1 Create src/services/ directory and verify the directory exists
- [x] 2.2 Create content/ directory at project root (outside frontend/) and verify the directory exists
- [x] 2.3 Create sample courses.json in public/ with version field and empty courses array, and verify the file exists at /courses.json path in browser dev server

## 3. Content Service Implementation

- [x] 3.1 Create src/services/contentService.ts with in-memory cache Map<string, Course> and verify the file compiles
- [x] 3.2 Implement loadCourses() function that fetches /courses.json, validates with CourseRegistrySchema, and returns CourseRegistry, and verify the function returns validated registry or throws on network error
- [x] 3.3 Implement loadCourse(id: string) function that checks cache first, then fetches course JSON from registry path, validates with CourseSchema, caches result, and returns Course, and verify cache hit returns from memory and cache miss loads from network
- [x] 3.4 Implement loadUnit(courseId: string, unitId: string) function that loads course via loadCourse, finds unit by ID, and returns Unit, and verify the function returns correct unit or throws error when unit not found
- [x] 3.5 Add error handling for missing files, network errors, and validation failures with descriptive error messages, and verify error messages include file path and validation details

## 4. Vite Configuration

- [x] 4.1 Configure Vite to serve content/ directory as static assets (either by symlinking to public/content/ or using assets.include in vite.config.ts), and verify JSON files in content/ are accessible via fetch in browser
- [x] 4.2 Verify content files are served correctly by starting dev server and fetching a test JSON file from browser console

## 5. Sample Content Creation

- [x] 5.1 Create minimal bd1-mysql.json in content/ with valid Course structure (id, title, units array with at least one unit, exams object), and verify the file passes CourseSchema validation
- [x] 5.2 Update courses.json in public/ to reference bd1-mysql.json with correct file path, and verify loadCourses() can find the course in registry
- [x] 5.3 Create minimal bd2-postgres-nosql.json in content/ with valid Course structure, and verify the file passes CourseSchema validation

## 6. Testing

- [x] 6.1 Write unit tests for loadCourses() mocking fetch responses and verify tests cover success case, network error, and validation error
- [x] 6.2 Write unit tests for loadCourse() mocking fetch and cache, and verify tests cover cache hit, cache miss, course not found, and validation error
- [x] 6.3 Write unit tests for loadUnit() and verify tests cover unit found and unit not found scenarios
- [x] 6.4 Run all tests with `npm test` and verify all tests pass

## 7. Integration Verification

- [x] 7.1 Start dev server with `npm run dev` and verify server starts without errors
- [ ] 7.2 Test full flow in browser console: call loadCourses(), then loadCourse('bd1-mysql'), then loadUnit('bd1-mysql', 'unit-1'), and verify all calls return typed objects without errors (see INTEGRATION_TESTING.md for manual steps)
- [ ] 7.3 Verify cache works by calling loadCourse('bd1-mysql') twice and confirming second call returns from cache (use network tab to verify no second fetch) (see INTEGRATION_TESTING.md for manual steps)
