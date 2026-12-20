# DESIGN.md — El Boticario de Pepe

> Reglas vivas del proyecto. Leer antes de tocar UI. Las correcciones de diseño/motion que surjan se acumulan acá.

## Identidad y dirección de arte

**Dirección:** Dark Academia reconstruida como libro encuadernado (frontispicio, capítulos I–V, placas, ledger, colofón). Referencia funcional en `docs/rea-dark-academia/INSTRUCCIONES-ecommerce-pociones.md`; **no** se copian textos, ilustraciones ni código del preview.

- **Marca:** El Boticario de Pepe. Tagline: «Creaciones para quienes aún creen en lo imposible.» Emblema: sigilo de Seere en `src/components/media/seere-sigil-dark.svg` (oro `#e9d9b0` sobre transparente, para fondos oscuros); el propio sigilo trae sus aros, sin roundel CSS adicional. Variantes: `seere-sigil.svg` (oscuro para fondos claros) y `seere-sigil.png` (2000×2000, fuente de los iconos).
- **Favicon e iconos:** `src/app/icon.svg` (sigilo claro sobre fondo `#14110f`), `src/app/favicon.ico` (16/32/48) y `src/app/apple-icon.png` (180×180), generados desde el sigilo.
- **Paleta fija — Velvet Hour** (sin selector de paletas; tema oscuro único, no se usa `.dark`):
  - `--ground #1D1B2C`, `--surface #27253A`, `--ink #EADBB8`, `--ink-2 #A8A1B9`, `--gilt #D2B47A`, `--seal #5E9A98`, `--seal-ink #7FB5B2`, `--on-seal #1D1B2C`.
  - Derivados: `--gilt-hair` (55% gilt), `--gilt-faint` (18% gilt).
  - **Colisión de tokens:** el `--accent` del brief (acción principal) se renombró a **`--seal`**; `--accent` queda como tinte sutil de shadcn (gilt 12%). Primario: botones y acciones = `--seal` con texto `--on-seal`; errores y avisos = `--seal-ink`; `--gilt` es el único oro (sin gradientes ni brillos).
  - Tokens shadcn remapeados: `--primary: var(--seal)`, `--ring: var(--gilt)`, `--destructive: var(--seal-ink)`, `--radius: 0px`.
- **Tipografía:** Cormorant Garamond (display, 500/600 + itálica) y EB Garamond (cuerpo, 400/500 + itálica) vía `next/font/google`. `.sc` = small caps, tracking `.14em`, peso 500. `em` en títulos = `--gilt` sin itálica. Números `oldstyle-nums`.
- **Ornamento único:** rombos/diamantes (reglas SVG, esquinas de placas, separadores). Nada de destellos, meteoros, auroras ni tarjetas mágicas.
- **Grano:** `body::before` fijo, `opacity .07`, `mix-blend-mode: overlay`, `feTurbulence` en data URI 160×160; `pointer-events: none`, `z-index: 100`.
- **Foco:** `:focus-visible { outline: 1px solid var(--gilt); outline-offset: 3px; }`. Skip link al inicio.
- **Radios:** 0 en todo salvo roundel/emblema, chips circulares del contador y sello de lacre.
- **Breakpoint único:** `768px` (`--pad-x: 64px` → `22px`). Ancho de columna: `1160px`.
- **Voz:** rioplatense sobrio (voseo, sin lunfardo), es-AR, precios en ARS con formato `$10.000`. Nada de historia inventada, citas falsas ni cifras ficticias: lo que falta va marcado **PENDIENTE** en la UI.

### Excepciones deliberadas frente a `design-taste-frontend`

El brief del usuario prevalece sobre los criterios genéricos de la skill:

- Se usan fondo oscuro, grano de papel, ornamentos (rombos, marcos dobles, guardas) y partículas: son parte de la dirección Dark Academia pedida.
- Las secciones pueden superar una pantalla: la home es un libro por capítulos con navegación por anclas.
- El saludo y la estética «de imprenta» (mayúsculas pequeñas, itálicas, serif) son intencionales.

Sí se respetan: foco visible, contraste, sin overflow horizontal a 390 px, labels visibles, sin datos inventados, hover sutil, `prefers-reduced-motion`.

## Sistema de componentes

- **Masthead** sticky (76 px desktop / 64 px mobile) con barra de progreso de scroll (`scaleX`), emblema + marca, nav `.sc`, botón redondo de bolsa con contador, hamburguesa mobile que abre un `Sheet` lateral (índice).
- **Hero/frontispicio:** lámpara radial en `::before`, viñeta en `::after`, `HeroDust` en `z-index: 1`, contenido en `z-index: 3`. Título en palabras `.w` con `--i`, `em` dorado, regla corta, `.lede` itálica, CTA primario **«Ver el catálogo»** (`/catalogo`) y ghost **«Conocer la botica»** (`#la-botica`), imprint en small caps, ilustración propia `HeroCabinet` (SVG 400×470 en arco, líneas 1 px, `role="img"` + `aria-label` en español).
- **Guardas (Endpaper):** franja de 56 px con patrón SVG de rombos enlazados 28×28, opacidad .22.
- **Capítulos:** `padding: 120px 0` (64 px mobile); encabezado centrado `.sc` + `h2` + `InkRule` (regla SVG que se dibuja).
- **Placas:** `.plate` con borde `--gilt-hair`, `outline` interior `--gilt-faint` (`offset -7px`), dos rombos en esquinas opuestas (7×7, rotados 45°); hover/focus-within refuerza el outline y separa los rombos 2 px. Imágenes de producto en ventana con forma de arco (radio superior 46%), placeholder explícito con `BottleGlyph` + «Imagen pendiente» cuando no hay foto.
- **Ledger:** filas con puntos guía (radial-gradient), item + nota, valor en Cormorant itálica `--gilt`; hover con tinte gilt 5%.
- **Capítulo II (home):** placa alta con Dragon's Breath (grande), Phoenix Ashes (chica) y Moon Dust (mediana); debajo, placa ancha a medida con CTA «Cómo encargar».
- **Inventario (capítulo IV):** las diecisiete piezas (individuales y sets) en placas con el mismo patrón de pestañas que `/catalogo`: Pequeñas / Medianas / Grandes / Kits, con contador `aria-live`; inicia en Pequeñas (siempre hay una pestaña activa) y no usa chips ni animación de entrada por ítem.
- **Bookplate (club):** formulario cliente nombre + email, validación en español, errores en `--seal-ink`, `role="status"` + `aria-live="polite"`, Ex Libris con nombre en vivo y `Seal` de lacre propio (`--seal` + inicial `--on-seal`). Sin red ni storage: el mensaje aclara que el envío real está pendiente.
- **Colofón:** regla, marca, nota tipográfica, links, año romano `MMXXVI`, nota PENDIENTE de legales/envíos/pagos.
- **Catálogo** (`/catalogo`): 17 productos (15 individuales + 2 sets), filtro cliente Todas / Individuales / Sets; placas sin animación de entrada por ítem. Divine Beast Blood existe en dos tamaños con el mismo nombre y distinto slug: `divine-beast-blood` (grande, $20.000) y `divine-beast-blood-pequena` (pequeña, $10.000).
- **Ficha** (`/catalogo/[slug]`): galería en placa, colección, título, precio itálico, descripción, botón primario «Agregar al carrito», ficha técnica en filas (colección, tipo, tamaño, materiales/medidas/stock y estado; los faltantes dicen PENDIENTE).
- **Carrito:** `CartProvider` cliente (useReducer + localStorage, hidratación segura), `CartSheet` lateral (Sheet de shadcn re-estilado) y página `/carrito` con cantidades, quitar, subtotal y CTA a checkout. Agregar al carrito abre el Sheet.
- **Checkout** (`/checkout`): demostración sin pagos ni envíos reales; validación por campo, resumen del pedido y confirmación con sello de lacre y aviso explícito («no se cobró nada»). Sin partículas ni animaciones decorativas.
- **404** (`not-found.tsx`) en la misma dirección de arte.

## Reglas de motion

- **Respetar `prefers-reduced-motion`** en toda animación (CSS media query + `useReducedMotion` de `motion/react`). Con reduced motion: estados finales visibles, sin canvas de partículas, transiciones a 1 ms y animaciones desactivadas.
- La entrada no se anima con JS por elemento: `InkObserver` (isla cliente única en layout) observa `.rule`, `.reveal`, `.dropcap`, `[data-reveal]` y contenedores `[data-plates]` (marca sus hijos `.reveal-plate`) y agrega `.is-inked`. El contenido de producto sigue siendo server component.
- Curvas: `--ease-ink: cubic-bezier(.45,0,.2,1)` para trazos y `clip-path`; `--ease-settle: cubic-bezier(.2,.7,.2,1)` para entradas y hover.
- Reglas SVG: `pathLength=1`, `stroke-dasharray: 1`, `stroke-dashoffset 1→0` (1.1 s). Rombos de la regla: opacidad 0→1 a los .9 s.
- Hero: palabras `.w` `translateY(8px)` + opacidad 0→1, .7 s, delay `.35s + i*60ms`; lámpara radial `scale(.85)→1` 1.6 s; arco: marcos se dibujan 1.2–1.6 s, objetos `pop-up` suben 14 px, rayos `rotate(-18deg) scale(.9)→1` 1.4 s.
- Reveals: `translateY(10px)` + opacidad 0→1, .8 s, delay `i*80ms`. Placas: `clip-path: inset(-10px 50% -10px 50%)` → `inset(-10px)`, .6 s, delay `i*90ms`; hijos 6 px + opacidad, delay `i*90ms + .45s`.
- Hover: placa (outline + rombos 2 px, .22 s), botón (icono `translateX(4px)` .28 s; `::after` inset 4 px con borde, .2 s; active baja 1 px e inset 6 px), fila ledger (tinte 5 %, .2 s), imagen de placa `scale(1.02)` .5 s, sello de lacre (opacidad 0, `scale(1.15) rotate(-8deg)` → visible, .32 s).
- No hay loops, rebotes, parpadeos ni animaciones decorativas en ficha, catálogo, carrito ni checkout.
- Animar `transform`, `opacity`, `clip-path` y colores de trazo/borde; evitar layout (width/height/top/left) y `box-shadow`.

## Partículas

- **Solo en el hero de la home.** Nunca en ficha, catálogo, carrito, checkout ni club.
- Implementación: `HeroDust` (`"use client"`) consulta `useReducedMotion()` y devuelve `null` si está activo; usa `matchMedia` para 48 partículas en desktop y 28 en mobile.
- Parámetros: `size .35`, `staticity 60`, `ease 60`, `color "#D2B47A"`, `vx 0`, `vy -0.03`, `refresh false`.
- Va detrás del contenido (`z-index: 1`, contenido en `z-index: 3`), dentro de un wrapper `aria-hidden="true"` y `pointer-events-none`, con `motion-reduce:hidden`. El canvas no tapa el texto ni intercepta clics.
- Si se toca `Particles`, verificar que no se rompa el chequeo de reduced motion del wrapper.

## Reglas de código/UI

- Server components por defecto; `"use client"` solo en islas con estado o efectos (masthead, sheet/carrito, filtro de catálogo, formularios, InkObserver, HeroDust, AddToCart, QtyControl).
- No inventar props: leer la interfaz real en `src/components/ui/` antes de usar un componente.
- Componentes prohibidos en este proyecto: `SparklesText`, `AuroraText`, `Meteors`, `Floating3DParticles`, `ShimmerButton`, `MagicCard`.
- Copys nuevos: rioplatense sobrio, español es-AR, sin promesas no verificadas; lo faltante se marca PENDIENTE.

## Pendientes de diseño/contenido

- Fotos de producto: las etiquetas de las imágenes originales dicen «Moonlight Apothecary»; el cambio a «El Boticario de Pepe» quedó pendiente (las ediciones automáticas fallaron por credenciales). Las fichas lo aclaran.
- Descripciones de los sets, materiales/medidas/stock, lista «lo que no vas a encontrar», canal de contacto para pedidos a medida, destinos legales/envíos/pagos.
- Posible mejora: en `/catalogo/[slug]`, con `cacheComponents` + streaming, `notFound()` responde 200 con `noindex` (el test lo acepta); si se necesita 404 HTTP real, evaluar una estrategia fuera de cacheComponents o un middleware.
