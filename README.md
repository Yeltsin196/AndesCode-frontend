# NexaWorks · Presentación-Terminal del Plan Estratégico 2026–2027

Presentación interactiva para la defensa del Trabajo Final (UNET · Maestría en
Informática · Procesos Estratégicos y de Información). No son láminas planas:
es un dashboard con navegación por secciones (Empresa, DOFA, CMI, Mapa
estratégico, Planes de acción, Participación) más una terminal secundaria y
colapsable para las demostraciones EN VIVO de la API de Claude sobre el
proyecto TesloShop (backend NestJS + frontend Next.js) y la votación de la
audiencia desde sus celulares.

Cada sección se puede abrir haciendo clic en la barra lateral **o** escribiendo
el comando de siempre en la terminal (`claude explain --empresa`, `claude
analyze --dofa`, etc.) — el comando ahora abre el panel visual correspondiente
en vez de imprimir texto.

## Despliegue en Vercel (10 minutos, todo gratis)

1. **Sube este proyecto a un repositorio de GitHub** (privado está bien).
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repo.
   Framework: Next.js (lo detecta solo). Deploy.
3. **API key de Claude:** Project → Settings → Environment Variables →
   `ANTHROPIC_API_KEY` = tu clave. Redeploy.
4. **Votación (Upstash Redis):** Project → Storage → **Upstash Redis (Marketplace)**
   → Create. Vercel inyecta solas `KV_REST_API_URL` y `KV_REST_API_TOKEN`. Redeploy.
   *Sin este paso todo funciona igual, excepto la votación por celular
   (queda el respaldo `claude poll --manual`).*

Prueba local: `npm install && npm run dev` (crea `.env.local` a partir de
`.env.example`). En local la votación usa memoria: sirve para ensayar.

## Guion sugerido (≈15 minutos)

| Min | Comando | Escena |
|----:|---|---|
| 0 | *(pantalla con banner)* | Bienvenida |
| 1 | `claude poll --qr` | La audiencia escanea el QR y vota la Pregunta 1 mientras presentan |
| 2 | `claude explain --empresa` | Identificación, misión, visión, organigrama |
| 4 | `claude poll --results 1` | Resultados en vivo → conectar con la debilidad D1 |
| 5 | `claude analyze --dofa` | DOFA y estrategias |
| 7 | `claude show --cmi` → `claude show --mapa` | Perspectivas, indicadores y mapa |
| 8 | `claude run plan-3` | Plan del cliente: anuncio de la demo |
| 9 | `claude onboard --sin-contexto "¿dónde se maneja la autenticación?"` | Respuesta genérica: el problema |
| 10 | **Voluntario pregunta** → `claude onboard "su pregunta"` | Respuesta con archivo y función reales |
| 11 | `cat auth.service.ts` | La sala VERIFICA que el archivo existe: no hubo alucinación |
| 12 | `claude poll --results 2` | ¿Invertirían en FinApp? (votaron al inicio) |
| 12 | `claude audit backend` | Auditoría técnica en vivo → Plan 4: la IA asiste, el comité decide |
| 14 | `claude minuta` | El acta de ESTA sesión, generada en vivo (usar `nota "..."` durante la charla) |
| 15 | Conclusiones | Cierre |

**Comandos de respaldo si falla internet:** todas las secciones estáticas
(`explain`, `analyze`, `show`, `run`) funcionan sin conexión; la votación tiene
`claude poll --manual 1 12,6,3,2`; y `onboard`/`audit` muestran una respuesta
de respaldo si la API no responde. La exposición nunca se cae.

## Comandos completos

Escribe `help` dentro de la terminal.

Extra: `claude clone https://github.com/usuario/repo` descarga en vivo un repo
público pequeño y permite `claude audit clone` o
`claude onboard --repo clone "pregunta"` — para cuando el jurado diga
*"¿y funciona con cualquier proyecto?"*.

## Arquitectura

- `pages/index.js` — raíz de composición: dashboard + terminal
- `components/layout/` — `DashboardShell`, `Sidebar`, `Header`
- `components/sections/` — una por escena del plan (tarjetas, matriz DOFA,
  indicadores, mapa estratégico en SVG, planes, participación)
- `components/terminal/` — panel de terminal colapsable (efecto de tipeo,
  historial ↑/↓) para las demos en vivo; los comandos de contenido/encuesta
  quedan como alias que navegan al dashboard
- `pages/participa.js` — página móvil de votación (QR)
- `pages/api/*` — rutas serverless: la API key **nunca** llega al navegador
- `lib/repoContext.json` — contexto curado de TesloShop (36 archivos clave)
- `lib/planContext.js` — el Plan Estratégico completo como contexto de `ask`
- `lib/plan.js` — contenido estructurado de las escenas + fallbacks

Costo estimado de la exposición completa (con ensayos): USD 1–2 de API.
