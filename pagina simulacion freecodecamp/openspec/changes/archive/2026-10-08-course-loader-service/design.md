# Design

## Context

The frontend project currently has Zod schemas defined in `src/schemas/` (CourseSchema, UnitSchema, ExamSchema, etc.) and validation helper functions in `src/schemas/index.ts`. However, there is no service layer for loading course content from JSON files. The spec `json-schema-validation` already defines the validation requirements; this design implements the loading and caching service that consumes those schemas.

Vite is configured with `@vitejs/plugin-react` and `vite-tsconfig-paths` for path aliases. The `public/` directory is available for static assets by default in Vite.

## Goals / Non-Goals

**Goals:**
- Provide a centralized service for loading course content from JSON files via fetch API
- Implement in-memory caching for loaded courses to optimize performance
- Integrate with existing Zod schemas for type-safe validation
- Return typed TypeScript objects (Course, Unit) to UI components
- Handle errors gracefully with descriptive messages

**Non-Goals:**
- Static imports of JSON at build time (choosing dynamic fetch for flexibility)
- Persistent caching across sessions (session-scoped cache only)
- Preloading all courses on startup (lazy load on demand)
- Backend API integration (this is client-side only for MVP)

## Decisions

### 1. Dynamic Fetch vs Static Import

**Decision:** Use dynamic `fetch()` for loading JSON files at runtime.

**Rationale:**
- **Bundle size optimization**: Course content (Markdown + SQL) can be large. Static imports would bundle all content into the JS bundle, increasing download size.
- **Iteration speed during Fase 5**: When processing `archivos_cursos/` into JSON, content will change frequently. Dynamic fetch allows editing JSON and refreshing without rebuild.
- **Future compatibility**: Fase 2 (LLM-generated courses) will require dynamic loading anyway. This design scales naturally.
- **Cache mitigates overhead**: In-memory cache means only the first request per session incurs network latency.

**Alternatives considered:**
- **Static import**: Better for production perf but hinders development iteration and increases bundle size significantly.
- **Preload on startup**: Faster for subsequent views but increases initial load time and memory usage unnecessarily.

### 2. Cache Implementation

**Decision:** Use JavaScript `Map<string, Course>` for in-memory cache with session-scoped lifetime.

**Rationale:**
- **Simple and efficient**: Map provides O(1) lookup by course ID.
- **Session-scoped by default**: Cache clears on page refresh/close, matching the need for content updates during development.
- **No external dependencies**: Native Map, no additional library overhead.
- **Lazy eviction**: No LRU needed - cache only grows until session ends. Given 2 courses in MVP, memory impact is negligible.

**Alternatives considered:**
- **localStorage cache**: Would persist across sessions but adds complexity (serialization, quota limits) and could serve stale content after JSON updates.
- **LRU cache**: Unnecessary complexity for MVP with small number of courses.

### 3. File Structure

**Decision:**
```
edu-platform/frontend/
├── public/
│   └── courses.json           # Course registry (metadata only)
├── content/                   # (new directory at project root, symlinked or copied to public/)
│   ├── bd1-mysql.json
│   └── bd2-postgres-nosql.json
└── src/
    └── services/
        └── contentService.ts   # New service
```

**Rationale:**
- **courses.json in public/**: Small metadata file, always loaded. Vite serves files from `public/` at root path.
- **content/ at project root**: Separates content from frontend code. Can be symlinked into `public/content/` or configured via Vite `publicDir`/`assets.include`.
- **services/ directory**: Follows existing project structure (schemas/ already exists). Natural place for business logic services.

**Alternatives considered:**
- **All JSON in public/**: Simpler but mixes assets with content files.
- **JSON in src/**: Would require static imports, defeating the dynamic fetch decision.

### 4. Error Handling Strategy

**Decision:** Throw errors with descriptive messages for all failure modes. Let calling code decide how to handle (show error UI, retry, etc.).

**Rationale:**
- **Caller flexibility**: UI components can choose to show toast, error boundary, or retry logic based on context.
- **Type safety**: Throwing preserves the typed return contract - if loadCourse returns Course, it's guaranteed valid or throws.
- **Descriptive messages**: Includes path to invalid field, missing file, or network error to aid debugging.

**Alternatives considered:**
- **Return Result type (Ok/Error)**: More explicit but adds ceremony. Given the scope, throwing is acceptable.
- **Silent fallback**: Would hide errors from user and developers, making debugging harder.

### 5. Zod Integration Point

**Decision:** Validate JSON immediately after fetch, before caching or returning.

**Rationale:**
- **Cache integrity**: Only valid courses enter cache. Invalid JSON never reaches UI.
- **Fail fast**: Errors surface immediately when content is malformed, not when components try to use it.
- **Leverages existing schemas**: Reuses CourseSchema, UnitSchema already defined in `src/schemas/`.

**Flow:**
```
fetch JSON → Zod.parse() → Cache → Return typed object
                ↓
            Throw if invalid
```

### 6. Service API Design

**Decision:** Three main functions with clear responsibilities:
- `loadCourses()`: Load registry (courses.json)
- `loadCourse(id: string)`: Load individual course with cache
- `loadUnit(courseId: string, unitId: string)`: Load unit from course

**Rationale:**
- **Separation of concerns**: Registry loading vs course loading vs unit loading.
- **Composable**: loadUnit can call loadCourse, loadCourse calls loadCourses for metadata.
- **Type-safe**: Each function returns specific type (CourseRegistry, Course, Unit).

**Alternatives considered:**
- **Single load function with type parameter**: Less type-safe, harder to use.
- **Class-based service**: Overkill for MVP, functions are sufficient.

## Risks / Trade-offs

### Risk 1: Network latency on first load

**Risk:** Users experience delay when first loading a course due to network fetch.

**Mitigation:**
- Cache eliminates latency for subsequent loads in the same session.
- Course JSON files are static assets served from same domain (negligible latency, typically <50ms).
- Future optimization: Could add loading spinner or skeleton UI in calling components.

### Risk 2: JSON file path configuration

**Risk:** Paths in courses.json may not match actual file locations, causing 404 errors.

**Mitigation:**
- Clear error messages indicate which file failed to load.
- Documentation in AGENTS.md or README will specify expected structure.
- Test with sample JSON during implementation to verify paths work.

### Risk 3: Content directory organization

**Risk:** Symlinking or copying content/ to public/ may not work across all environments (Windows, macOS, Linux).

**Mitigation:**
- Option 1: Place content directly in `public/content/` during development (simplest).
- Option 2: Use Vite `assets.include` to include content/ directory in build without copying.
- Decision to be made during implementation based on what works reliably.

### Trade-off: Session-scoped cache vs persistent cache

**Trade-off:** Session cache clears on refresh, requiring re-fetch of content. Persistent cache would avoid this but adds complexity.

**Acceptable because:**
- Network latency is minimal for static assets.
- Content changes during development (Fase 5) - stale cache would be a problem anyway.
- Production users typically load a course once per session anyway.

## Open Questions

None. The design is fully specified and can proceed to implementation without blocking decisions.
