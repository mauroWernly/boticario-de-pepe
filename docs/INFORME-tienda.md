# Informe — Tienda "El Boticario de Pepe"

Fecha: 2026-12-17 · Sin commit ni push (cambios locales).

## Qué se construyó

- **Home libro:** masthead sticky con barra de progreso, índice mobile en Sheet y bolsa con contador; hero frontispicio con partículas doradas (solo ahí, detrás del contenido), ilustración SVG propia de gabinete en arco y CTAs «Ver el catálogo» / «Conocer la botica»; guardas; capítulos I–V (manifiesto real con capitular y marginalia, placas de producto + placa ancha a medida, ledger con promesas confirmadas y pendientes explícitos, seis ediciones, club con bookplate y sello de lacre); colofón.
- **Rutas:** `/`, `/catalogo` (filtro Todas / Individuales / Sets), `/catalogo/[slug]` (9 fichas prerenderizadas vía `generateStaticParams`), `/carrito`, `/checkout` (demostración sin pagos ni envíos), `not-found.tsx`.
- **Datos:** `src/lib/products.ts` con los 9 productos reales, precios ARS y fotos originales; sets y Deadly Nightshade con placeholder explícito. Formato `$10.000` en `src/lib/format.ts`.
- **Carrito:** `CartProvider` (useReducer + localStorage `botica-pepe-cart-v1`, hidratación segura), Sheet lateral y página `/carrito`. Agregar abre el Sheet.
- **Checkout demo:** validación por campo, resumen y confirmación con sello; aclara que no se cobra ni se envía nada.
- **Sistema visual:** tokens Velvet Hour fijos, `--seal` para acciones (colisión con `--accent` de shadcn resuelta), Cormorant Garamond + EB Garamond, radios 0, grano sutil, foco gilt, reduced motion completo.
- **Docs:** `DESIGN.md` actualizado con identidad y reglas; `README.md` actualizado.

## Evidencia de verificación

- `npm run lint` → OK (sin salida de errores).
- `npm run typecheck` → OK.
- `npm run build` → OK; 17 páginas generadas: `/`, `/_not-found`, `/carrito`, `/catalogo`, `/catalogo/[slug]` (parcial + 9 slugs estáticos), `/checkout`.
- `$env:CI="1"; npm run test:e2e` → **8 passed (7.4 s)**: smoke, home (capítulos, partículas detrás del contenido, 390 px sin scroll horizontal, foco visible, reduced motion sin canvas y reveals visibles), flujo catálogo → ficha → carrito → checkout demo, y ficha inexistente.
- QA visual con Playwright/Chrome a 1440×1000 y 390×844 sobre home, catálogo, ficha, carrito (lleno), sheet abierto y checkout: sin overflow horizontal; placa ancha ocupa 2 columnas (corregida clase `.wide`); skip-link oculto fuera de foco; capturas en `C:\Users\Mauro\AppData\Local\Temp\opencode\qa2\`.

## Limitación conocida

Con `cacheComponents` + PPR, `/catalogo/[slug]` con slug inexistente ejecuta `notFound()` y muestra la página de no encontrado con `noindex`, pero puede responder HTTP 200 (el streaming ya comenzó). `dynamicParams = false` no es compatible con `cacheComponents`. El test acepta 200/404 y exige la UI de no encontrado y `noindex` cuando es 200.

## Pendientes (marcados en la UI)

- **Etiquetas de las fotos:** dicen «Moonlight Apothecary». Las 6 ediciones con `generate_image` fallaron (`Invalid credential`); se usan las originales y las fichas aclaran el cambio pendiente.
- Descripciones de los sets Elixir Bathblood y Set of Many.
- Materiales, medidas y stock por producto.
- Lista «Lo que no vas a encontrar» del ledger.
- Canal de contacto para pedidos personalizados y destino real del formulario del club (hoy solo sesión local, sin red ni storage).
- Textos legales, envíos y pagos reales; checkout real y panel de administración.
