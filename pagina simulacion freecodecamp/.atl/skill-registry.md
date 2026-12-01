# Skill Registry

This registry contains compact rules for installed npm packages/skills used in this project.

## Installed Skills

### @monaco-editor/react

**Purpose**: Monaco Editor integration for React - code editor component for laboratorios

**Use when**: Implementing code editor panels in lesson components, especially for SQL practice in laboratorios

**Rules**:
- Import Editor from '@monaco-editor/react'
- Use `defaultLanguage="sql"` for SQL practice exercises
- Set `theme="vs-dark"` for dark mode compliance
- Use `onMount` to access editor instance for value retrieval
- Implement `onChange` to capture user code for test suite validation
- Use `height` prop to fit within 3-column layout (typically "60vh" or "70vh")
- For multi-file support, use `path` prop to maintain editor state across files
- Configure loader.config to use local monaco-editor package for Vite integration
- Wrap editor in error boundary to handle initialization failures

### react-markdown

**Purpose**: Markdown rendering component for theory panels - safely renders markdown to React elements

**Use when**: Displaying lesson theory, instructions, and quiz explanations in the central panel

**Rules**:
- Import ReactMarkdown from 'react-markdown'
- Always use for rendering lesson content from JSON (not dangerouslySetInnerHTML)
- Pass custom components via `components` prop for styling (e.g., custom headings, code blocks)
- Use remark/rehype plugins for syntax highlighting in code blocks (remark-gfm, rehype-highlight)
- Sanitize HTML output by default (react-markdown is XSS-safe by default)
- Wrap in overflow container for scrolling long content
- Use `remark-gfm` plugin for GitHub Flavored Markdown support (tables, task lists)
- Style headings, lists, and code blocks to match dark mode theme
- For code examples, use custom Code component with syntax highlighting

### zod

**Purpose**: TypeScript-first schema validation - validates JSON course content, progress schemas, and API inputs

**Use when**: Defining and validating data schemas for courses, units, lessons, exams, and user progress

**Rules**:
- Import * as z from 'zod'
- Define schemas for all JSON content structures (Course, Unit, Lesson, Exam, Quiz, Lab)
- Use `z.object()` for complex nested structures
- Use `z.array()` for collections (lessons in units, questions in exams)
- Use `z.enum()` for fixed-choice fields (lesson types, question types)
- Use `z.string().min()` and `.max()` for length validation
- Use `z.coerce.number()` for numeric fields from JSON
- Use `.parse()` for runtime validation when loading content from JSON files
- Use `.safeParse()` for optional validation with error handling
- Export inferred types with `z.infer<>` for TypeScript type safety
- Validate user progress structure before saving to localStorage
- Create reusable schemas for common patterns (id, title, description)

### @noeg/uselocalstorage

**Purpose**: React hook for localStorage with TypeScript support and cross-tab sync

**Use when**: Persisting user progress, preferences, and session data across browser sessions

**Rules**:
- Import { useLocalStorage } from '@noeg/uselocalstorage'
- Use for simple key-value pairs (theme, language, user preferences)
- Call with key and default value: `const [value, setValue] = useLocalStorage('key', defaultValue)`
- Use same API as useState - supports functional updates
- Wraps in try/catch for localStorage access errors (SSR, private browsing)
- Use for user progress tracking (completed lessons, quiz scores)
- Syncs automatically across tabs/windows
- Prefer over direct localStorage for React components
- For complex objects, ensure they are JSON-serializable
- Use prefix for namespacing if needed (e.g., 'edu-platform-progress')

### react-storage-complete

**Purpose**: Complete React hooks for localStorage/sessionStorage with prefix support

**Use when**: Advanced storage needs with namespacing, custom encoders, or session storage

**Rules**:
- Import { useLocalStorage, useSessionStorage } from 'react-storage-complete'
- Use `useLocalStorage` for persistent data (user progress, preferences)
- Use `useSessionStorage` for temporary data (current draft, active quiz state)
- Use `prefix` prop for namespacing (e.g., prefix='edu-platform')
- Supports custom encoder/decoder for non-JSON data
- Same useState-like API: `[value, setValue] = useLocalStorage(key, defaultValue)`
- Automatic sync across hooks and browser tabs
- Use for structured progress objects with multiple courses
- Combine with Zod for schema validation on load
- Prefer over @noeg/uselocalstorage when prefix support is needed

### reltype

**Purpose**: Type-first PostgreSQL query builder for TypeScript - no code generation, automatic camelCase/snake_case conversion

**Use when**: Backend database layer for PostgreSQL operations (phase 2+)

**Rules**:
- Import { defineTable, col } from 'reltype'
- Define tables once with TypeScript: `const usersTable = defineTable('users', { id: col.serial().primaryKey(), ... })`
- No Prisma schema file, no decorators, no code generation
- Automatic camelCase ↔ snake_case conversion (usersTable.userId ↔ user_id column)
- Use repository pattern: `const userRepo = createRepo(usersTable)`
- Build queries with fluent API: `.select().where().orderBy().paginate()`
- Use for CRUD operations on course data, user progress, exam results
- Supports raw SQL when needed with `.query()` method
- Built-in streaming for large datasets
- Use in backend API routes (Express) for database access
- Type-safe queries - TypeScript infers return types from table definition

## Failed Skills (Not Installed)

The following skills failed to install and are not available:
- express-typescript-api-best-practices (GitHub auth failed)
- express-api-generator (GitHub auth failed)
- pgtyped (no valid SKILL.md found)
- zod-validation (marketplace access issue)
- local-storage (marketplace access issue)
- azure-postgres-ts (marketplace access issue)

## Usage Guidelines

1. **Import patterns**: Always use named imports or default imports as specified in each skill's rules
2. **Type safety**: Leverage TypeScript types from all packages (especially Zod and reltype)
3. **Error handling**: Wrap storage operations in try/catch for localStorage errors
4. **Performance**: Use debouncing for editor onChange events to avoid excessive re-renders
5. **Validation**: Always validate JSON content with Zod before use
6. **Dark mode**: Ensure all UI components (Monaco, markdown) use dark theme
7. **SSR consideration**: Check for window existence before accessing localStorage
