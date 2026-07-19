# CLAUDE.md — frontend (NexaWorks Presentación-Terminal)

Vite + React + TypeScript. Dashboard de la presentación del Plan Estratégico
NexaWorks 2026-2027 + terminal de demo en vivo + página móvil de votación.
Este workspace es parte de un monorepo — ver `../CLAUDE.md` para lo que cruza
con `backend/` (Docker Compose, despliegue).

## Comandos

- `npm run dev` (desde aquí) o `npm run dev:frontend` (desde la raíz) — Vite
  dev server en `http://localhost:5173`. Necesita el backend corriendo (ver
  `../backend/CLAUDE.md` o `docker compose up -d` en la raíz) y
  `VITE_API_BASE_URL` apuntándole (`.env.local`, por defecto
  `http://localhost:3001`).
- `npm run build` — build de producción; genera `dist/index.html` (dashboard)
  y `dist/participa.html` (voto móvil), dos entradas Vite independientes.
- `npm run preview` — sirve el build de producción localmente.

## Arquitectura

- `src/App.tsx` — raíz de composición del dashboard: guarda el estado
  compartido mínimo (sección activa, si la terminal está abierta, resultados
  de encuestas) y renderiza `DashboardShell` + `TerminalPanel`.
- `src/components/layout/` — `DashboardShell`, `Sidebar`, `Header` —
  navegación del dashboard entre secciones (`components/layout/sections.ts`).
- `src/components/sections/` — una por escena del plan (Empresa, DOFA, CMI,
  Mapa estratégico, Planes de acción, Participación), consumiendo datos
  estructurados de `src/lib/plan.ts`.
- `src/components/terminal/TerminalPanel.tsx` — panel secundario/colapsable
  con el parser de comandos (`run()`) para las demos en vivo (`onboard`,
  `audit`, `ask`, `clone`, `minuta`, `ls`/`cat`). Los comandos de contenido
  estático y de encuesta (`explain`, `analyze`, `show`, `run plan-N`,
  `poll ...`) navegan al panel del dashboard correspondiente en vez de
  imprimir texto (props `onGoSection`/`onSelectPlan`/`onShowQr`/
  `onLoadResults`/`onResetPoll`/`onManualResults` en `App.tsx`).
- `src/lib/plan.ts` — contenido estructurado (objetos/arrays) de las
  escenas; `FALLBACKS` respalda las demos en vivo si el backend falla.
- `src/lib/apiClient.ts` — helper `callApi()` compartido, apunta a
  `VITE_API_BASE_URL`. Ver `../backend/CLAUDE.md` para el contrato exacto de
  cada ruta `/api/*` que consume.
- `src/ParticipaApp.tsx` (entry `participa.html`) — votación móvil. Genera un
  `voterToken` (`crypto.randomUUID()`) persistido en `localStorage` y lo
  manda en cada voto para que el backend deduplique server-side; el flag
  `voted-poll-<id>` en `localStorage` sigue existiendo como chequeo rápido
  local, complementario al dedupe del servidor (no sustituto). No usa el
  sistema de componentes del dashboard (se mantiene simple a propósito para
  el wifi del auditorio); solo comparte tokens visuales de
  `src/styles/globals.css`.
- Dos entradas Vite (`index.html` para el dashboard, `participa.html` para
  la votación), sin `react-router` — nunca hubo navegación cliente entre
  ellas.

## Convenciones

- TypeScript (pedido explícito del usuario al migrar de Next.js a Vite).
- Dependencias mínimas: `react`/`react-dom`/`vite`/`@vitejs/plugin-react` +
  excepciones ya aprobadas `lucide-react` (iconos) y
  `@fontsource/space-grotesk` (fuente autoalojada, evita depender de Google
  Fonts el día de la defensa). No sumar más sin acordarlo primero.
- Gráficos y diagramas (mapa estratégico, indicadores) se construyen a mano
  con SVG/CSS, sin librería de charts.
- Estilos: `src/styles/globals.css` para tokens (`:root`), reset y las clases
  de `ParticipaApp.tsx`. Todo componente bajo `components/` usa CSS Modules
  (`*.module.css`).
- Texto de cara al público en español; código y comentarios técnicos breves.
- Este workspace **nunca** tiene la API key de Anthropic ni el contexto
  curado de demo — eso vive solo en `backend/`.
