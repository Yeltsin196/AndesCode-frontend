# frontend — AndesCode Presentación-Terminal

Vite + React + TypeScript. Dashboard de la presentación del Plan Estratégico
AndesCode 2026-2027 + terminal de demo en vivo + página móvil de votación.

Parte de un monorepo — ver [`../README.md`](../README.md) para el flujo
completo con Docker Compose y el guion de la defensa, y
[`CLAUDE.md`](CLAUDE.md) para la arquitectura interna.

## Correr en local

Necesita el backend corriendo (ver [`../backend/README.md`](../backend/README.md)
o `docker compose up -d` en la raíz del monorepo).

```bash
cp .env.example .env.local     # por defecto ya apunta a http://localhost:3001
npm install
npm run dev                    # http://localhost:5173
```

## Build de producción

```bash
npm run build       # genera dist/index.html (SPA de entrada única)
npm run preview      # sirve ese build localmente
```

`VITE_API_BASE_URL` debe apuntar al backend desplegado en el build de
producción (no está fijado a ningún hosting todavía). En un hosting estático
real (no Vite dev/preview) hace falta un rewrite de SPA (`/*` →
`/index.html`) para que `/participa` resuelva — `vercel.json` ya lo trae para
Vercel.
