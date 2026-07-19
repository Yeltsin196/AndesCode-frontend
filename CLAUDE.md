# CLAUDE.md — Presentación-Terminal NexaWorks

Proyecto Next.js 14 (pages router) que sirve la presentación interactiva del
Plan Estratégico NexaWorks 2026-2027. Practica lo que el plan predica: este
archivo es el contexto para que Claude Code trabaje el repo sin onboarding.

## Comandos
- `npm run dev` — desarrollo (votación en memoria, no requiere Redis)
- `npm run build` — build de producción (igual que Vercel)

## Arquitectura
- `pages/index.js`: raíz de composición. Guarda el estado compartido mínimo
  (sección activa, si la terminal está abierta, resultados de encuestas) y
  renderiza `DashboardShell` + `TerminalPanel`.
- `components/layout/`: `DashboardShell`, `Sidebar`, `Header` — navegación
  del dashboard entre secciones (`components/layout/sections.js`).
- `components/sections/`: una por escena del plan (Empresa, DOFA, CMI, Mapa
  estratégico, Planes de acción, Participación), consumiendo datos
  estructurados de `lib/plan.js`.
- `components/terminal/TerminalPanel.js`: panel secundario/colapsable con el
  parser de comandos (`run()`) para las demos en vivo (`onboard`, `audit`,
  `ask`, `clone`, `minuta`, `ls`/`cat`). Los comandos de contenido estático y
  de encuesta (`explain`, `analyze`, `show`, `run plan-N`, `poll ...`) siguen
  aceptándose como alias: en vez de imprimir texto, navegan al panel del
  dashboard correspondiente (ver props `onGoSection`/`onSelectPlan`/
  `onShowQr`/`onLoadResults`/`onResetPoll`/`onManualResults` en
  `pages/index.js`).
- `lib/plan.js`: contenido estructurado (objetos/arrays, no texto/ASCII) de
  las escenas; `FALLBACKS` respalda las demos en vivo si la API falla.
- `lib/apiClient.js`: helper `callApi()` compartido entre `TerminalPanel` y
  las acciones de encuesta de `pages/index.js`.
- `pages/participa.js`: votación móvil. Bloquea doble voto con localStorage.
  No usa el sistema de componentes del dashboard (se mantiene simple a
  propósito para el wifi del auditorio); solo comparte tokens visuales de
  `styles/globals.css`.
- `pages/api/ask|onboard|audit`: llaman a Anthropic vía `lib/server.js`
  (modelo claude-sonnet-4-6). Los prompts de sistema restringen las respuestas
  al contexto provisto (anti-alucinación) y exigen citar rutas de archivo.
- `pages/api/vote|results`: Upstash Redis vía REST (`KV_REST_API_URL/TOKEN`);
  si no hay env vars usa memoria global (solo válido en dev).
- `pages/api/clone`: descarga ≤10 archivos fuente pequeños de un repo público
  de GitHub para demos en vivo; límites duros de tamaño.
- `lib/repoContext.json`: contexto curado del proyecto TesloShop (NO editar a
  mano; regenerar con el script de curaduría si cambian los repos).

## Convenciones
- Sin TypeScript. Dependencias: `next`/`react`/`react-dom` + una única
  excepción aprobada, `lucide-react` (iconos tree-shakeable para el
  dashboard). Gráficos y diagramas (mapa estratégico, indicadores) se
  construyen a mano con SVG/CSS, sin librería de charts. No sumar más
  dependencias sin acordarlo primero.
- Estilos: `styles/globals.css` para tokens (`:root`), reset y las clases de
  `pages/participa.js`. Todo componente nuevo bajo `components/` usa CSS
  Modules (`*.module.css`, nativo de Next, sin dependencias nuevas).
- Texto de cara al público en español; código y comentarios técnicos breves.
- La API key SOLO se lee en `lib/server.js` (servidor). Nunca importarla en
  componentes de página.
