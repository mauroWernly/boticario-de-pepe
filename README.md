# El Boticario de Pepe — pociones decorativas

Tienda de pociones decorativas hechas a mano, construida como un libro encuadernado (frontispicio, capítulos I–V, colofón) con dirección de arte **Dark Academia** y paleta fija **Velvet Hour**. Precios en pesos argentinos (ARS).

## Stack

| Pieza | Versión instalada | Uso |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.5.2 | Framework; `cacheComponents: true`, `partialPrefetching: true` |
| React / React DOM | 19.3.1 | UI |
| TypeScript | ^5 (ver `package.json`) | Tipado |
| Tailwind CSS | 4.3.3 (`@tailwindcss/turbopack`) | Estilos |
| shadcn/ui | CLI 4.24.1, preset `base-nova` (Base UI) | Componentes base en `src/components/ui` |
| Magic UI | registry `@magicui/*` | `Particles` (solo en el hero de la home) |
| Motion | ^15.0.3 | `useReducedMotion` y utilidades |
| Playwright | ^1.66.0 | Tests E2E (`channel: "chrome"`) |
| Skills de agente | tasteskill `design-taste-frontend` + catálogo `emilkowalski/skills` | Criterio de diseño y motion (`.agents/skills`) |

## Prerequisitos

- Node ≥ 22 (probado con 24.20.0) y npm.
- Chrome instalado (Playwright usa `channel: "chrome"`).

## Scripts

```bash
npm run dev        # desarrollo
npm run build      # build de producción (necesario antes de los E2E)
npm run start      # servir el build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
$env:CI="1"; npm run test:e2e   # Playwright (PowerShell); en bash: CI=1 npm run test:e2e
```

Los E2E levantan `npm run start -- -p 3210` (si `CI=1` no reutilizan un server previo).

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Masthead, hero (frontispicio con partículas y SVG propio del gabinete), guardas, capítulos I–V (manifiesto, catálogo en placas con una poción chica, una mediana y una grande, ledger, inventario filtrable, club con bookplate) y colofón |
| `/catalogo` | Los 17 productos en placas con filtro cliente Todas / Individuales / Sets |
| `/catalogo/[slug]` | Ficha de producto con precio, descripción, ficha técnica (PENDIENTE en materiales/medidas/stock) y agregar al carrito; `generateStaticParams` para los 17 slugs |
| `/carrito` | Carrito completo con cantidades, quitar, subtotal y CTA a checkout |
| `/checkout` | Checkout de demostración: valida datos, muestra resumen y confirma sin cobrar ni enviar nada |
| 404 | `not-found.tsx` con la misma dirección de arte |

También hay un Sheet lateral de carrito (se abre desde la bolsa del masthead y al agregar una pieza) y un Sheet de índice mobile.

## Estructura

- `src/app/` — `layout.tsx` (Cormorant Garamond + EB Garamond, `CartProvider`, `Masthead`, `InkObserver`, `Colophon`, `CartSheet`), `globals.css` (tokens Velvet Hour, utilidades de imprenta, keyframes de tinta, reduced motion), `page.tsx`, `catalogo/`, `carrito/`, `checkout/`, `not-found.tsx`.
- `src/components/site/` — masthead, hero, SVG propio del gabinete (`hero-cabinet.tsx`), `hero-dust.tsx` (partículas con reduced motion), guardas, reglas SVG, sello de lacre, capítulos de la home, bookplate, colofón.
- `src/components/shop/` — `cart-provider.tsx`, `cart-sheet.tsx`, `product-card.tsx`, `product-media.tsx` (foto o placeholder con botella), `add-to-cart.tsx`, `qty-control.tsx`.
- `src/lib/products.ts` — catálogo tipado de 17 productos reales; `src/lib/format.ts` — precios ARS (`$10.000`).
- `tests/e2e/` — `smoke.spec.ts`, `home.spec.ts`, `flow.spec.ts`.
- `docs/rea-dark-academia/` — brief de dirección de arte y evidencia REA; `DESIGN.md` — reglas vivas de diseño y motion.

## Catálogo (datos reales)

| Pieza | Tipo | Colección | Precio | Imagen |
|---|---|---|---|---|
| Phoenix Ashes | individual, pequeña | The Legendary Collection | $10.000 | foto real¹ |
| Vampire Blood | individual, pequeña | The Crimson Vow Collection | $10.000 | foto real¹ |
| Divine Beast Blood (chica) | individual, pequeña | The Mythical Collection | $10.000 | foto real¹ (descripción pendiente) |
| Basilisk Venom | individual, pequeña | The Mythical Collection | $10.000 | foto real¹ |
| Pickled Eyeballs | individual, pequeña | The Curio Cabinet Collection | $10.000 | foto real¹ |
| Moon Dust | individual, mediana | The Celestial Collection | $15.000 | foto real¹ |
| Bone Rejuvenation | individual, mediana | The Forbidden Collection | $15.000 | foto real¹ |
| Beetle Juice | individual, mediana | The Legendary Collection | $15.000 | foto real¹ |
| Love Potion No. 034 | individual, mediana | The Crimson Vow Collection | $15.000 | foto real¹ |
| Elixir of Life | individual, mediana | The Gilded Dawn Collection | $15.000 | foto real¹ |
| Unfiltered Poison | individual, mediana | The Wicked Bloom Collection | $15.000 | foto real¹ |
| Dragon's Breath | individual, grande | The Mythical Collection | $20.000 | foto real¹ |
| Love Potion | individual, grande | The Fever Dream Collection | $20.000 | foto real¹ |
| Deadly Nightshade | individual, grande | The Forbidden Collection | $20.000 | foto real¹ |
| Divine Beast Blood (grande) | individual, grande | The Mythical Collection | $20.000 | foto real¹ (descripción pendiente) |
| Elixir Bathblood | set (en preparación) | — | $35.000 | foto real¹ (descripción pendiente) |
| Set of Many | set (en preparación) | — | $35.000 | foto real¹ (descripción pendiente) |

¹ Las fotos son las originales provistas; sus etiquetas todavía dicen «Moonlight Apothecary». El cambio de etiqueta a «El Boticario de Pepe» está pendiente (ver PENDIENTES).

## Carrito y checkout

- Carrito 100% local: `CartProvider` con `useReducer`, persistido en `localStorage` (`botica-pepe-cart-v1`), con hidratación segura y máximo 20 unidades por pieza. Agregar una pieza abre el Sheet.
- Checkout de demostración: valida nombre, correo, dirección y teléfono; confirma en pantalla con sello de lacre y aclara que no se procesa pago ni envío real. no hay integración con Mercado Pago, Stripe ni logística.

## Partículas y movimiento

- Las partículas (`Particles`) se montan **solo** en el hero de la home, detrás del contenido, con `aria-hidden`, `pointer-events-none` y 48 (desktop) / 28 (mobile) partículas color `#D2B47A`.
- `HeroDust` usa `useReducedMotion()` de `motion/react` y no monta el canvas si está activo; el CSS además deja los estados finales visibles y desactiva animaciones/transiciones con `prefers-reduced-motion: reduce`.
- El resto de las entradas es CSS (reglas que se dibujan, reveals, placas con `clip-path`) disparado por la isla `InkObserver` vía IntersectionObserver.

## Verificación

Correr tras cambios:

```bash
npm run typecheck
npm run lint
npm run build
$env:CI="1"; npm run test:e2e
```

## Estado y PENDIENTES

**Implementado y verificado**: home completa, catálogo con filtro, fichas de los 17 productos, carrito local y checkout de demostración; tests E2E de smoke, home (secciones, 390 px sin overflow horizontal, foco visible, reduced motion sin canvas) y flujo catálogo → ficha → agregar → persistencia → checkout → confirmación, más ficha inexistente.

**Limitación conocida**: con `cacheComponents` + streaming, un slug inexistente llama a `notFound()` pero la respuesta puede ser HTTP 200 con `<meta name="robots" content="noindex">` (Next documenta que el status queda 200 si la respuesta ya empezó a streamear). El test acepta 200/404 y verifica la página de no encontrado y el `noindex`.

**Pendientes de contenido/integración** (marcados en la UI donde corresponde):

- Etiquetas de las fotos de producto: aún dicen «Moonlight Apothecary»; el intento de edición de imagen falló por credenciales, así que se usaron los archivos originales. Las fichas lo aclaran.
- Descripciones de Divine Beast Blood (grande y chica), Elixir Bathblood y Set of Many.
- Materiales, medidas y stock de cada pieza.
- Lista «lo que no vas a encontrar» del capítulo III.
- Canal de contacto real para pedidos personalizados y destino del formulario del club (hoy solo sesión local, sin red).
- Textos legales, envíos y medios de pago reales.
- Checkout real y panel de administración.
