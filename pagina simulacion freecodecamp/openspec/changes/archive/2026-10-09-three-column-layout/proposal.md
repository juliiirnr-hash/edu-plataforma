# Proposal

## Why

El frontend actual es solo el placeholder default de Vite. Necesitamos establecer la estructura base de la aplicación educativa (layout de 3 columnas inspirado en freeCodeCamp) antes de conectar con contenido real. Este cambio establece la fundación visual y de navegación de la aplicación.

## What Changes

- Crear componente `AppLayout.tsx` con grid de 3 columnas (Sidebar | TheoryPanel | EditorPanel)
- Implementar `Sidebar.tsx` con navegación de unidades (datos dummy)
- Implementar `TheoryPanel.tsx` para renderizado de Markdown (placeholder react-markdown)
- Implementar `EditorPanel.tsx` para Monaco Editor o quizzes (placeholder)
- Configurar React Router v6 con rutas básicas (`/`, `/course/:id`, `/course/:id/unit/:unitId`)
- Implementar modo oscuro global con CSS variables
- Configurar tipografía legible para lectura extensa
- Implementar responsive design: sidebar colapsable en móviles
- Crear header minimalista con logo y menú móvil

## Capabilities

### Modified Capabilities
- `frontend-foundation`: Poblar el spec existente (actualmente con 0 requisitos) con requisitos de layout de 3 columnas, routing, modo oscuro y responsive design.

## Impact

- **Frontend**: Reemplaza App.tsx placeholder con estructura real de la aplicación
- **Componentes**: Crea 4 nuevos componentes principales (AppLayout, Sidebar, TheoryPanel, EditorPanel)
- **Routing**: Introduce React Router v6 para navegación SPA
- **Estilos**: Configura modo oscuro global y variables CSS
- **Dependencies**: Usa react-router-dom (ya instalado), react-markdown (ya instalado), @monaco-editor/react (ya instalado)
