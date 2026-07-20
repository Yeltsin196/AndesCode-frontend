# CLAUDE.md — frontend (AndesCode Presentación-Terminal)

Vite + React + TypeScript. Dashboard de la presentación del Plan Estratégico
AndesCode 2026-2027 + terminal de demo en vivo + página móvil de votación.
Este workspace es parte de un monorepo — ver `../CLAUDE.md` para lo que cruza
con `backend/` (Docker Compose, despliegue).

## Comandos

- `npm run dev` (desde aquí) o `npm run dev:frontend` (desde la raíz) — Vite
  dev server en `http://localhost:5173`. Necesita un backend corriendo en
  `VITE_API_BASE_URL` (`.env.local`, por defecto `http://localhost:3001`) —
  ver `../CLAUDE.md` para cómo levantarlo con Docker.
- `npm run dev:prod-api` (`vite --mode prod`) — mismo dev server, pero contra
  el backend de producción en vez del local: lee `.env.prod.local`
  (gitignored, copiar de `.env.prod.example`) en vez de `.env.local`. Nunca
  edites `.env.local` para esto — el modo separado evita que quede
  apuntando a prod "por accidente" en el flujo normal. Para que funcione,
  el backend de prod necesita `http://localhost:5173` en su
  `CORS_ORIGINS` (si no, el browser bloquea el request por CORS aunque la
  URL sea correcta).
- `npm run build` — build de producción; una sola entrada Vite
  (`dist/index.html` + un bundle). `vercel.json` trae el rewrite
  `/(.*)→/index.html` para que `/participa` resuelva en un hosting estático
  real (Vite ya lo hace solo en `dev`/`preview`).
- `npm run preview` — sirve el build de producción localmente.

## Arquitectura

- `src/main.tsx` — entry point de Vite: boilerplate de
  `ReactDOM.createRoot(...).render(...)`, sin lógica propia.
- `src/Root.tsx` — `BrowserRouter` de `react-router-dom` con la tabla de
  rutas (`/participa/*` → `ParticipaApp`, `/*` → `App`, el dashboard). Sigue
  siendo una sola SPA con **una** entrada Vite — agregar una página nueva es
  una línea en esta tabla, no una entrada nueva en `vite.config.ts` ni una
  regla de rewrite nueva en el host (el catch-all de `vercel.json` alcanza
  para cualquier cantidad de rutas).
- `src/App.tsx` — raíz de composición del dashboard: guarda el estado
  compartido mínimo (sección activa, si la terminal está abierta, resultados
  de encuestas) y renderiza `DashboardShell` + `TerminalPanel`.
- `src/components/layout/` — `DashboardShell`, `Sidebar`, `Header` —
  navegación del dashboard entre secciones (`components/layout/sections.ts`).
- `src/components/sections/` — una por escena del plan (Empresa, DOFA, CMI,
  Mapa estratégico, Planes de acción, Participación), consumiendo datos
  estructurados de `src/lib/plan.ts`.
- `src/components/ui/` — piezas compartidas sin estado de negocio propio
  (`Card`, `Badge`, `Gauge`, `SectionHeader`, `MetricBar`, `Button`). `Button`
  encapsula el botón icono+label+disabled que se repetía igual 3 veces en
  `ParticipaSection`; los botones de `Sidebar`/`Header`/`PlanesSection` NO lo
  usan — son patrones visuales distintos (nav-item con dot, toggle con
  chevron, tab sin icono) usados una sola vez cada uno, no duplicación real.
  `MetricBar` es la barra "ilustrativa del umbral" para metas del plan sin
  resultado medido todavía (CMI y Planes de acción comparten el mismo
  componente para que se vean idénticas); `Gauge` es para datos MEDIDOS de
  verdad (conteo de votos) — no intercambiar los dos.
- `src/components/terminal/TerminalPanel.tsx` — panel secundario/colapsable
  con el parser de comandos (`run()`) para las demos en vivo (`onboard`,
  `ask`, `clone`, `ls`/`cat`). La auditoría de repos NO vive acá — tiene su
  propio panel (`AuditSection`, ver más abajo). Los comandos de contenido
  estático y de encuesta (`explain`, `analyze`, `show`, `run plan-N`,
  `poll ...`, `reviews`) navegan al panel del dashboard correspondiente en vez
  de imprimir texto (props `onGoSection`/`onSelectPlan`/`onShowQr`/
  `onLoadResults`/`onResetPoll`/`onManualResults`/`onLoadRatings`/
  `onResetRatings` en `App.tsx`).
- `src/lib/plan.ts` — contenido estructurado (objetos/arrays) de las
  escenas; `FALLBACKS` respalda las demos en vivo si el backend falla.
- `src/lib/api/client.ts` — cliente HTTP real: `openapi-fetch` tipado con
  `src/lib/api/schema.d.ts` (generado, committeado — NO editar a mano, ver
  `npm run api:gen` en `../CLAUDE.md`). Cada call-site usa `api.GET(path,
  ...)`/`api.POST(path, ...)` con `path` restringido a las rutas reales del
  backend (autocompletado + error de compilación si no existe) y el tipo de
  respuesta inferido solo por el path, sin generics manuales.
- `src/lib/apiClient.ts` — ya NO es el transporte, solo `ApiError` (permite
  a callers distinguir un 409 de un error genérico) y `unwrap()`, que
  convierte el `{data, error, response}` de `openapi-fetch` de vuelta al
  patrón "devuelve o lanza" (`const x = await unwrap(api.GET(...))`).
- `src/ParticipaApp.tsx` (montado en `/participa` vía `Root.tsx`) — votación
  móvil. Compone `components/participa/Poll.tsx` y
  `components/participa/RatingForm.tsx` (valoración con estrellas + comentario
  + nombre), ambos usando `src/lib/voterToken.ts` (`getVoterToken()`,
  `crypto.randomUUID()` persistido en `localStorage`) para que el backend
  deduplique server-side; los flags `voted-poll-<id>`/`rated-audience` en
  `localStorage` siguen existiendo como chequeo rápido local, complementario
  al dedupe del servidor (no sustituto). Usa las mismas utilities de Tailwind
  y los mismos tokens de `src/styles/globals.css` que el resto del dashboard,
  pero sin los componentes de `components/ui/` (se mantiene simple a
  propósito para el wifi del auditorio — marcado plano, sin `<Card>`/`<Modal>`
  ni el resto del sistema de piezas compartidas).

## Convenciones

- TypeScript (pedido explícito del usuario al migrar de Next.js a Vite).
- Dependencias mínimas: `react`/`react-dom`/`vite`/`@vitejs/plugin-react` +
  excepciones ya aprobadas `lucide-react` (iconos), `@fontsource/space-grotesk`
  (fuente autoalojada, evita depender de Google Fonts el día de la defensa),
  `react-router-dom` (ruteo cliente de `Root.tsx`, agregado a pedido explícito
  del usuario para que sumar páginas nuevas sea escalable), `openapi-fetch`
  (cliente HTTP tipado desde el spec generado — ver `src/lib/api/`;
  `openapi-typescript`, que genera `schema.d.ts`, es solo devDependency, no
  va al bundle) y `tailwindcss`/`@tailwindcss/vite` (estilos, ver abajo — el
  paquete `tailwindcss` va como devDependency, el CSS se procesa en build,
  no va al bundle de JS). No sumar más sin acordarlo primero.
- Gráficos y diagramas (mapa estratégico, indicadores) se construyen a mano
  con SVG/CSS, sin librería de charts.
- Estilos: Tailwind CSS v4 (pedido explícito del usuario, reemplazó CSS
  Modules — ver commit de la migración si hace falta el historial). Sin
  archivo de config JS: el plugin `@tailwindcss/vite` (en `vite.config.ts`)
  ya escanea el código fuente solo. Todo el tema vive en
  `src/styles/globals.css` dentro de un bloque `@theme` (`--color-*` para la
  paleta, `--radius-sm/md/lg`, `--font-mono`/`--font-display`,
  `--shadow-glow-green`, `--blur-glass` y varias `--animate-*` con sus
  `@keyframes` debajo) — cualquier color/espaciado/radio nuevo se agrega ahí,
  nunca como CSS suelto en un componente. Los componentes usan utilities de
  Tailwind directamente en el `className` del JSX, sin `*.module.css` (el
  sistema anterior, retirado por completo). La única CSS que no es utility
  vive en `src/styles/globals.css` bajo `@layer components`, reservada para
  patrones irreducibles que dependen de una custom property inyectada por JS
  o de pseudo-elementos con `@property`/`content` (`.glass-card`/
  `.glass-card-interactive` que usa `Card` para el glow dinámico por
  `--accent`, `.icon-ring` que usa `SectionHeader` para el anillo animado del
  ícono, `.mobile-shell` para el fondo de `ParticipaApp.tsx`) — todo lo demás
  (spacing, layout, tipografía, color) es utilities inline, no agregar clases
  nuevas ahí salvo que sea genuinamente imposible con utilities/arbitrary
  values.
- Texto de cara al público en español; código y comentarios técnicos breves.
- Este workspace **nunca** tiene la API key de Anthropic ni el contexto
  curado de demo — eso vive solo en `backend/`.
