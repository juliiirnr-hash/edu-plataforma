# Tasks

## 1. Estructura de Carpetas

- [x] 1.1 Crear directorio `src/components/layout/` y verificar que existe
- [x] 1.2 Crear directorio `src/components/panels/` y verificar que existe

## 2. Modo Oscuro y Tipografía

- [x] 2.1 Definir variables CSS en `src/index.css` para colores de modo oscuro (--color-bg, --color-text, --color-primary, --color-border) y verificar que las variables están en :root
- [x] 2.2 Configurar tipografía base en `src/index.css` con font-family Inter, line-height 1.6, y font-size 16px, y verificar que las reglas se aplican al body

## 3. React Router Setup

- [x] 3.1 Configurar BrowserRouter en `src/main.tsx` envolviendo App con Router, y verificar que la aplicación compila sin errores
- [x] 3.2 Crear componente `src/pages/Dashboard.tsx` con placeholder "Cursos Disponibles" y verificar que el componente renderiza
- [x] 3.3 Crear componente `src/pages/CourseView.tsx` con Outlet para child routes y verificar que el componente renderiza
- [x] 3.4 Crear componente `src/pages/UnitView.tsx` con placeholder "Vista de Unidad" y verificar que el componente renderiza
- [x] 3.5 Configurar rutas en App.tsx: `/` → Dashboard, `/course/:id` → CourseView, `/course/:id/unit/:unitId` → UnitView, y verificar que el routing funciona sin recarga de página

## 4. Header Minimalista

- [x] 4.1 Crear `src/components/layout/Header.tsx` con logo de texto "EduPlatform" y botón menú [☰] (visible solo en móvil), y verificar que el header renderiza
- [x] 4.2 Implementar state local en Header para sidebar toggle (useState para sidebarOpen), y verificar que el state se actualiza al click del botón

## 5. AppLayout (Grid de 3 Columnas)

- [x] 5.1 Crear `src/components/layout/AppLayout.tsx` con CSS Grid de 3 columnas en desktop (20% | 45% | 35%) y 2 columnas en móvil, y verificar que el grid se renderiza con proporciones correctas
- [x] 5.2 Integrar Header en AppLayout (fijo arriba), y verificar que el header está visible en todas las vistas
- [x] 5.3 Crear slots para Sidebar, TheoryPanel, EditorPanel usando Outlet children o props, y verificar que los paneles se renderizan en las columnas correctas

## 6. Sidebar con Datos Dummy

- [x] 6.1 Crear `src/components/panels/Sidebar.tsx` con array dummy de unidades (id, title, status: 'pending' | 'completed' | 'locked'), y verificar que el sidebar renderiza la lista de unidades
- [x] 6.2 Implementar indicadores visuales de estado (checkmark para completada, lock icon para bloqueada, círculo vacío para pendiente), y verificar que los indicadores son claramente distinguibles
- [x] 6.3 Implementar highlight visual para unidad actual (background color diferente), y verificar que la unidad activa se resalta cuando cambia

## 7. TheoryPanel (Markdown Placeholder)

- [x] 7.1 Crear `src/components/panels/TheoryPanel.tsx` con react-markdown para renderizar contenido Markdown, y verificar que el componente acepta prop `content: string`
- [x] 7.2 Implementar placeholder cuando content está vacío ("Selecciona una unidad para ver el contenido"), y verificar que el placeholder es visible cuando no hay contenido
- [x] 7.3 Configurar scroll independiente en TheoryPanel, y verificar que el panel tiene su propio scrollbar

## 8. EditorPanel (Monaco/Quiz Placeholder)

- [x] 8.1 Crear `src/components/panels/EditorPanel.tsx` con renderizado condicional (Monaco placeholder o Quiz placeholder), y verificar que el componente acepta prop `lessonType: 'laboratorio' | 'teorico-quiz'`
- [x] 8.2 Implementar placeholder Monaco con mensaje "Editor SQL (Monaco se implementará en Fase 3)" para tipo 'laboratorio', y verificar que el placeholder es visible
- [x] 8.3 Implementar placeholder Quiz con lista dummy de preguntas para tipo 'teorico-quiz', y verificar que el placeholder es visible

## 9. Responsive Mobile

- [x] 9.1 Configurar media query o breakpoint Tailwind md: para ocultar Sidebar en móvil (<768px), y verificar que el Sidebar está oculto en pantallas pequeñas
- [x] 9.2 Implementar layout de 2 columnas en móvil (TheoryPanel arriba, EditorPanel abajo, cada uno 100% ancho), y verificar que los paneles se apilan verticalmente en móvil
- [x] 9.3 Implementar sidebar overlay en móvil (fixed position, z-index 50, backdrop semi-transparent) cuando se abre desde el menú [☰], y verificar que el sidebar se superpone sobre el contenido

## 10. Integración y Testing

- [x] 10.1 Reemplazar App.tsx placeholder con AppLayout envolviendo CourseView con rutas anidadas, y verificar que la aplicación muestra el layout de 3 columnas en `/course/test/unit-1`
- [x] 10.2 Verificar que el modo oscuro global se aplica (fondo oscuro, texto claro) inspeccionando los estilos renderizados
- [x] 10.3 Verificar tipografía legible (line-height, font-size, contraste) en TheoryPanel con contenido Markdown de prueba
- [x] 10.4 Verificar responsive design resizeando el navegador a ancho <768px y confirmando que Sidebar se oculta y layout pasa a 2 columnas
- [x] 10.5 Verificar navegación SPA sin recarga: navegar entre `/`, `/course/test`, `/course/test/unit-1` y confirmar que no hay recarga de página
