# Design

## Context

El frontend actual tiene App.tsx placeholder de Vite. Tailwind CSS ya está configurado con modo oscuro en `index.css` (clases `bg-background text-text`). Las dependencias necesarias (react-router-dom, react-markdown, @monaco-editor/react) ya están instaladas. El spec `frontend-foundation` tiene requisitos de configuración base ya completados; este cambio agrega requisitos de layout, routing y responsive.

## Goals / Non-Goals

**Goals:**
- Establecer layout de 3 columnas funcional para vistas de curso
- Implementar navegación SPA con React Router
- Configurar modo oscuro global con variables CSS
- Crear componentes placeholder reutilizables para teoría y práctica
- Implementar responsive design para móviles

**Non-Goals:**
- Conectar a content-loader-service (para Fase 2/3)
- Implementar navegación completa (dashboard, perfil, etc.)
- Componentes de quiz funcionales (placeholder solo)
- Monaco Editor completamente configurado (placeholder solo)
- Toggle de tema (modo oscuro es permanente)

## Decisions

### 1. Layout Structure: CSS Grid

**Decisión:** Usar CSS Grid con 3 columnas en desktop, 2 columnas en móvil.

**Rationale:**
- CSS Grid permite proporciones flexibles (20% | 45% | 35%)
- Más fácil de manejar que Flexbox para layouts de 3 columnas
- Tailwind tiene soporte nativo para grid
- Responsive breakpoint (md:) es claro y predecible

**Alternativas consideradas:**
- Flexbox: Más complejo para 3 columnas con proporciones específicas
- CSS Framework (Material UI, Chakra): Sobrepeso para MVP, Tailwind ya está configurado

### 2. Component Organization

**Decisión:** Crear componentes en `src/components/layout/` y `src/components/panels/`.

**Estructura:**
```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx (grid de 3 columnas + header)
│   │   └── Header.tsx (logo + menú móvil)
│   └── panels/
│       ├── Sidebar.tsx (navegación de unidades)
│       ├── TheoryPanel.tsx (Markdown rendering)
│       └── EditorPanel.tsx (Monaco/Quiz placeholder)
```

**Rationale:**
- Separa layout structure de paneles de contenido
- Organiza por propósito (layout vs panels)
- Facilita reutilización en futuras vistas

### 3. Datos Dummy para Sidebar

**Decisión:** Array hardcodeado de unidades en Sidebar, sin conectar a content-loader-service.

**Estructura de datos dummy:**
```typescript
interface DummyUnit {
  id: string;
  title: string;
  status: 'pending' | 'completed' | 'locked';
}

const dummyUnits: DummyUnit[] = [
  { id: 'unit-1', title: 'Introducción', status: 'completed' },
  { id: 'unit-2', title: 'Modelo ER', status: 'completed' },
  { id: 'unit-3', title: 'Normalización', status: 'pending' },
  // ...
];
```

**Rationale:**
- Separa concerns: UI primero, integración después
- Fase 1 es "Foundation & Structure" - layout debe funcionar sin datos
- Más fácil debuggear: si falla layout, no es culpa de integración
- En Fase 3 se conecta a `loadUnit()` real

### 4. React Router v6: Browser Router

**Decisión:** Usar `BrowserRouter` con rutas anidadas.

**Estructura de rutas:**
```typescript
<Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/course/:id" element={<CourseView />}>
    <Route path="unit/:unitId" element={<UnitView />} />
  </Route>
</Routes>
```

**Rationale:**
- `BrowserRouter` es más robusto que `HashRouter` para SEO (futuro)
- Rutas anidadas permiten compartir layout entre `/course/:id` y `/course/:id/unit/:unitId`
- Outlet children para renderizado nested (header persiste)

**Alternativas consideradas:**
- HashRouter: No recomendado, URLs menos limpias
- React Router v5: v6 es más simple y moderno, ya instalado

### 5. Dark Mode: CSS Variables en :root

**Decisión:** Definir variables CSS en `index.css` con valores de modo oscuro.

**Ejemplo:**
```css
:root {
  --color-bg: #0f172a; /* slate-900 */
  --color-text: #f1f5f9; /* slate-100 */
  --color-primary: #3b82f6; /* blue-500 */
  --color-border: #334155; /* slate-700 */
}
```

**Rationale:**
- Variables permiten cambios globales fáciles
- Tailwind usa `bg-background text-text` que referencia estas variables
- Consistente con configuración actual en `index.css`
- Facilita futura customización si se desea

### 6. Tipografía: Inter Font

**Decisión:** Usar fuente Inter (sans-serif) con line-height 1.6 y font-size base 16px.

**Rationale:**
- Inter es fuente moderna, legible, optimizada para screens
- line-height 1.6 es estándar de accesibilidad para lectura
- 16px es tamaño base WCAG AA compliant
- Se puede cargar desde Google Fonts o usar fallback system-ui

### 7. Responsive Strategy: Tailwind Breakpoints

**Decisión:** Usar breakpoint `md:` (768px) para separar desktop/móvil.

**Estrategia:**
- Desktop (md+): 3 columnas (Sidebar | Theory | Editor)
- Móvil (<md): 2 columnas apiladas (Theory arriba, Editor abajo)
- Sidebar: oculto por default en móvil, toggleable con menú [☰]

**Rationale:**
- 768px es breakpoint estándar de Tailwind
- 2 columnas apiladas es mejor UX en móvil que 3 colapsadas
- Sidebar full-width en móvil ocupa demasiado espacio para contenido

### 8. State Management: useState Local

**Decisión:** Usar useState local en componentes para sidebar toggle y unidad actual.

**Rationale:**
- Por ahora no hay state global compartido (Context/Zustand es Fase 2 decisión)
- useState es suficiente para: sidebar open/close, unidad seleccionada
- Menos sobrecarga para MVP
- Se puede migrar a Zustand en Fase 2 si necesario

## Risks / Trade-offs

### Risk 1: Sidebar Toggle en Móvil

**Risk:** Sidebar overlay puede bloquear contenido o usar z-index incorrecto.

**Mitigación:**
- Usar fixed positioning con z-index alto (50)
- Agregar backdrop semi-transparent cuando sidebar está abierto
- Asegurar que cierre al click fuera o al navegar

### Risk 2: Monaco Editor Placeholder

**Risk:** Monaco Editor es pesado, puede ralentizar carga inicial.

**Mitigación:**
- Usar lazy loading con React.lazy cuando se implemente real
- Placeholder actual solo muestra mensaje, no instancia Monaco
- En Fase 3 se puede configurar lazy loading apropiado

### Trade-off: Datos Dummy vs Real

**Trade-off:** Datos dummy no reflejan progreso real, pero permiten iterar en layout.

**Aceptable porque:**
- Fase 1 es sobre estructura visual, no datos
- Progreso real se conecta en Fase 2/3 cuando content-loader-service está listo
- Valida la UX del layout sin depender de integración compleja

### Trade-off: Header Minimalista

**Trade-off:** Header sin navegación completa limita descubribilidad de cursos.

**Aceptable porque:**
- Navegación completa pertene a Fase 3 (Dashboard real)
- Header actual (logo + menú móvil) es suficiente para layout de curso
- Se puede extender en futuro sin breaking changes

## Open Questions

Ninguna. El diseño está completamente especificado y puede proceder a implementación sin decisiones pendientes.
