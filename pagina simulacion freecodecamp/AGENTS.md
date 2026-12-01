# Plataforma Educativa — Instrucciones para Agentes

## Stack Tecnológico

### Frontend
| Tecnología | Versión/Configuración | Propósito |
|------------|----------------------|-----------|
| **Framework** | Vite + React 18+ | Build tool y framework UI |
| **Lenguaje** | TypeScript (strict mode) | Type safety |
| **Validación** | Zod | Validación de esquemas JSON |
| **Editor** | Monaco Editor | Editor de código para laboratorios |
| **Estilos** | Tailwind CSS | Sistema de diseño |
| **Estado** | Por definir (Context vs Zustand) | State management |
| **Routing** | React Router v6 | Navegación |
| **Persistencia** | localStorage (try/catch wrapper) | Progreso del usuario |
| **Hooks storage** | @noeg/uselocalstorage, react-storage-complete | Hooks para localStorage |

### Backend
| Tecnología | Versión/Configuración | Propósito |
|------------|----------------------|-----------|
| **Runtime** | Node.js 18+ | Backend JavaScript |
| **Framework** | Express.js (o FastAPI/Python - por definir) | API REST |
| **Lenguaje** | TypeScript (si Express) o Python (si FastAPI) | Type safety |
| **Validación** | Zod (TypeScript) o Pydantic (Python) | Validación de inputs |
| **Base de datos** | PostgreSQL (Fase 2) | Persistencia de datos |
| **ORM** | Prisma (TypeScript) o SQLAlchemy (Python) | Abstracción de DB |
| **Documentación** | Swagger/OpenAPI | Documentación API |
| **Autenticación** | JWT (Fase 2) | Auth tokens |

### Fase 2 - Generación de Cursos
| Tecnología | Propósito |
|------------|-----------|
| **LLM API** | OpenAI GPT-4 o Anthropic Claude (por definir) |
| **Document parsers** | PDF (pdf-parse), DOCX (mammoth), TXT (nativo) |
| **Storage** | AWS S3, Cloud Storage, o local filesystem |
| **Queue** | BullMQ (Node) o Celery (Python) |

## Base de Conocimiento

La Knowledge Base (`knowledge-base/`) contiene la documentación completa del proyecto:

| Archivo | Contenido |
|---------|----------|
| [01_vision_y_objetivos.md](knowledge-base/01_vision_y_objetivos.md) | Propósito, objetivos por actor, alcance (MVP y Fase 2) |
| [02_descripcion_general.md](knowledge-base/02_descripcion_general.md) | Stack tecnológico, arquitectura general, integraciones |
| [03_actores_y_roles.md](knowledge-base/03_actores_y_roles.md) | Actores, RBAC, permisos, rutas públicas/privadas |
| [04_modelo_de_datos.md](knowledge-base/04_modelo_de_datos.md) | Entidades, ERD, relaciones, seed data, validación Zod |
| [05_reglas_de_negocio.md](knowledge-base/05_reglas_de_negocio.md) | Reglas codificadas por dominio (RN-XX) con código |
| [06_funcionalidades.md](knowledge-base/06_funcionalidades.md) | Historias de usuario organizadas por épica |
| [07_flujos_principales.md](knowledge-base/07_flujos_principales.md) | Flujos extremo a extremo con diagramas |
| [08_arquitectura_propuesta.md](knowledge-base/08_arquitectura_propuesta.md) | Patrones, estructura de directorios, seguridad, performance |
| [09_decisiones_y_supuestos.md](knowledge-base/09_decisiones_y_supuestos.md) | Decisiones de diseño + supuestos inferidos |
| [10_preguntas_abiertas.md](knowledge-base/10_preguntas_abiertas.md) | Inconsistencias + preguntas abiertas priorizadas |

**Resumen del proyecto:**
Plataforma educativa tipo freeCodeCamp especializada en materias teóricas complejas (Bases de Datos 1 y 2). Modelo pedagógico híbrido: teoría profunda + práctica + evaluaciones integradoras.

## Skills Disponibles

| Agente | Rol | Skills que carga |
|--------|-----|------------------|
| Frontend Core | React/TypeScript/Tailwind | `@monaco-editor/react`, `react-markdown`, `zod`, `@noeg/uselocalstorage`, `react-storage-complete` |
| Backend Core | Express/PostgreSQL (Fase 2) | `reltype` |
| Orquestación | OPSX/SDD | `openspec-propose`, `openspec-apply-change`, `openspec-archive-change` |
| Exploración SDD | SDD / Explore | `visual-explore-options` |

Los compact rules de cada skill los resuelve el orquestador desde `.atl/skill-registry.md` (generado por `skill-registry`; no versionado — no está en el repo).

### Skill `visual-explore-options`

**Propósito**: Estandarizar la fase `explore` de Spec-Driven Development presentando al menos 2 opciones técnicas con por-qué, cómo se usa y esquema ASCII, pausando por selección del usuario antes de avanzar a `design.md`.

**Cuándo usarla**: Al iniciar la fase de exploración de un cambio que implique decisiones de arquitectura, frontend, backend, base de datos, APIs o componentes.

**Ubicación**: `.opencode/skills/visual-explore-options/SKILL.md` (también replicada en `.devin/skills/`, `.claude/skills/` y `skills/visual-explore-options.md`).

**Invocación**: `@visual-explore-options <contexto del change>`

---

## Integración MCP — Servidor de Archivos (Filesystem)

**Servidor**: `@modelcontextprotocol/server-filesystem` (oficial de Anthropic)

**Propósito**: Permitir al agente leer y explorar archivos y directorios del proyecto (CHANGES.md, ROADMAP.md, knowledge-base/, archivos_cursos/, etc.) sin salir del entorno de chat.

**Capacidades que se usarán**: `read_file`, `list_directory`, `search_files`.

**Límites de acceso**: Solo lectura en carpetas del proyecto; no escritura en archivos sensibles; no acceso a datos reales de pacientes.

**Configuración de ejemplo** (`opencode.jsonc` o equivalente del cliente):

```jsonc
{
  "mcp": {
    "servers": {
      "filesystem": {
        "command": "npx",
        "args": [
          "@modelcontextprotocol/server-filesystem",
          "C:\\Users\\Cara Palida\\Downloads\\pagina simulacion freecodecamp"
        ]
      }
    }
  }
}
```

**Documentado como integración** (no como skill): El MCP queda registrado en `docs/skills-mcp/investigacion.md` y en este archivo; no se registra como skill en `.atl/skill-registry.md`.


## Roadmap de Changes

El roadmap está documentado en `ROADMAP.md` con 7 fases de implementación:

1. **Foundation & Structure** (2-3 días): Setup proyecto, layout 3 columnas, routing, modo oscuro
2. **Content Infrastructure** (2-3 días): JSON schemas, Zod validation, content loader, localStorage
3. **Core Pedagogical Features** (5-7 días): Theory panel, quiz component, lab component con Monaco, test suite
4. **Evaluation System** (3-4 días): Exámenes parciales, final exam, bloqueo de progreso
5. **Real Content Integration** (7-10 días): Procesar archivos_cursos/ en JSON (BD1 y BD2)
6. **Backend Foundation** (2-3 días): Schema DB, Prisma, API endpoints, preparación Fase 2
7. **Polish & Testing** (3-4 días): UI polish, error handling, performance, testing

**Timeline estimado:** 24-34 días (1-1.5 meses)

**Restricciones críticas del usuario:**
- Modelo híbrido de lecciones: `teorico-quiz` (teoría + quizzes, SIN editor) + `laboratorio` (práctica + test suite + Monaco)
- Hitos de evaluación obligatorios: parciales cada 4 unidades + final integrador
- Contenido basado en archivos_cursos/ (curso-basededatos1/, curso-basededatos2/)
- Interfaz visual: 3 columnas (sidebar | teoría | editor), modo oscuro

## Reglas Duras (específicas del proyecto)

Reglas globales ya definidas en `~/.claude/CLAUDE.md` (orquestador, governance, TDD, engram): el proyecto las hereda. Acá viven solo las reglas **específicas de este proyecto** + las universales que el global no cubre.

### TypeScript/React
- **NUNCA** usar tipo `any` → usar `unknown` o tipos específicos
- **NUNCA** componentes en camelCase → usar PascalCase (`CourseCard`, no `courseCard`)
- **SIEMPRE** tsconfig.json con `strict: true` → type checking estricto
- **SIEMPRE** hooks custom en camelCase con prefijo `use` (`useProgress`, `useCourse`)

### Código
- **SIEMPRE** validar todo input de usuario y JSON con Zod antes de usar
- **SIEMPRE** envolver localStorage en try/catch (puede fallar en modo privado o cuota llena)
- **SIEMPRE** usar TypeScript path aliases con `@/` (ej. `@/components/Button`)
- **SIEMPRE** componentes pequeños en un archivo, complejos en carpeta con `index.tsx`

### Estilos
- **SIEMPRE** usar Tailwind CSS para estilos (decisión del usuario)
- **NUNCA** estilos inline (excepto para casos muy específicos como cálculos dinámicos)
- **SIEMPRE** modo oscuro como default (inspirado en freeCodeCamp)

### Pedagogía
- **NUNCA** mezclar tipos de lección → separar explícitamente `teorico-quiz` y `laboratorio`
- **SIEMPRE** validar SQL por resultados (no sintaxis exacta) → más flexible para usuario
- **SIEMPRE** bloquear progreso cada 4 unidades hasta aprobar examen parcial
- **SIEMPRE** requerir examen final acumulativo para completar curso

### Contenido
- **SIEMPRE** basar temas y estructura en archivos_cursos/ (curso-basededatos1/, curso-basededatos2/)
- **SIEMPRE** enriquecer con investigación adicional si material incompleto
- **NUNCA** hardcodear contenido en código fuente → usar JSON modular

## Flujo de Trabajo

1. **Leer la KB** → `knowledge-base/` para entender arquitectura y reglas
2. **Leer el roadmap** → `ROADMAP.md` para entender fases de implementación
3. **Usar OPSX** → `/opsx:propose <change-name>` para crear cambios estructurados
4. **Implementar** → `/opsx:apply <change-name>` para ejecutar tareas
5. **Archivar** → `/opsx:archive <change-name>` para sincronizar specs y cerrar

## Decisiones Pendientes

- DP-02: State management (Context vs Zustand) - por definir
- DP-03: Backend framework (Express vs FastAPI) - por definir
- P1: Validación de SQL (estricta vs flexible) - recomendación: flexible
- I-05: Crear estructura de carpetas `edu-platform/` - bloquea implementación

## Referencias

- **freeCodeCamp:** https://www.freecodecamp.org (referencia UI/UX)
- **Materiales de estudio:** `archivos_cursos/curso-basededatos1/` y `archivos_cursos/curso-basededatos2/`
- **Referencias visuales:** `capturas_freecodecamp/`
- **Discovery:** `discovery/discovery.md`
