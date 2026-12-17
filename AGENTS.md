<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Proyecto

### Stack
- Next.js 16.5.2 (App Router, Turbopack) + React 19.3.1 + TypeScript + Tailwind CSS 4.3.3.
- shadcn/ui (preset `base-nova`, Base UI, `components.json`) + Magic UI (`@magicui/*` vía registry de shadcn) + Motion (`motion/react` ^15.0.3).
- Tests E2E con Playwright (`@playwright/test`, `channel: "chrome"`).
- Skills de agente instaladas en `.agents/skills` (tasteskill `design-taste-frontend` y catálogo de `emilkowalski/skills`). Antes de diseñar UI o animaciones, consultarlas (por ejemplo `emil-design-eng`, `animate`, `review-animations`, `animation-performance`, `learn-taste`).

### Estructura
- `src/app/` — rutas, layouts y `globals.css`.
- `src/components/ui/` — componentes shadcn/ui y Magic UI copiados al repo: son código propio, se editan acá.
- `src/lib/` — utilidades (`cn` en `src/lib/utils.ts`).
- `tests/e2e/` — tests Playwright.
- `DESIGN.md` — reglas de dirección de arte, motion, partículas y performance. **Leerlo antes de tocar UI.**

### Comandos
- `npm run dev` · `npm run build` · `npm run start`
- `npm run lint` · `npm run typecheck` · `npm run test:e2e` (correr `npm run build` antes)
- `npx shadcn@latest add @magicui/<componente>` para sumar más componentes Magic UI.

### Reglas
- Leer `DESIGN.md` antes de cambiar UI; acumular ahí las correcciones de diseño/motion.
- Componentes con hooks, animaciones o efectos van con `"use client"` y aislados; el contenido de producto debe renderizar en servidor.
- Partículas/efectos solo en hero/landing; nunca en ficha de producto, carrito ni checkout.
- Respetar `prefers-reduced-motion`.
- No inventar props de componentes: leer la interfaz real en `src/components/ui/` (p. ej. `SparklesText` recibe `children`, no `text`).
- No commitear secretos (`.env*` está en `.gitignore`).
- Tras cambios, verificar con `npm run typecheck`, `npm run lint`, `npm run build` y `npm run test:e2e`.
