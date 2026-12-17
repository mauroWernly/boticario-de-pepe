# Dark Academia → `ecommerce-pociones`

**Instrucciones para aplicar el estilo al e-commerce de pociones de bruja decorativas con partículas en movimiento.**

- Fecha: 2026-12-17
- Objetivo analizado: <https://skillsui.app/skills/dark-academia> (demo público: <https://skillsui.app/previews/dark-academia.html>)
- Método: **REA 7.2.0** (`capture_browser_scenario` / CLI `capture-browser-scenario`) con Chrome instalado, headless, 1440×1000 y 390×844, `prefers-reduced-motion: reduce`.
- Evidencia: `docs/rea-dark-academia/evidencia/` (capturas PNG, DOM, CSS, JS, accesibilidad, JSON de evidencia).
- IDs de evidencia REA: desktop `ev_b307aaa1ee313eaf3d5223a1766aa95fd25674fa6706066736f17f03280aa443`; mobile `ev_25b0b1d1f349052a4d93db2fe412fe5d3134598be9a229f70c8eb370e145b778`.

> **Transparencia y alcance.** La skill comercial de skillsui.app es paga (US$ 12/mes); sus archivos `SKILL.md` / `DESIGN.md` **no** fueron accedidos ni copiados. Todo lo que sigue es ingeniería inversa del **preview público** (HTML/CSS/JS observable) con REA. No copiar textos, ilustraciones SVG ni el código de la demo tal cual: se reconstruye el **sistema de diseño** con contenido, ilustración y copy propios de la botica. Fuentes: Google Fonts (OFL). Iconos del preview: Phosphor Light (MIT) vía CDN; en el proyecto usamos `lucide-react`, ya instalado.

---

## 1. Qué hace que este estilo funcione (principios rectores)

1. **La página es un libro encuadernado.** Hero = frontispicio; secciones = capítulos numerados (I, II, III…); cards = placas enmarcadas con epígrafe ("Plate/lámina"); precios = libro de cuentas; footer = colofón. La estructura es lo que sostiene el look, no solo los colores.
2. **Un solo oro plano (`--gilt`).** Líneas, marcos, títulos grandes y detalles. Sin gradientes brillantes, sin foil, sin glitter. El texto de lectura es marfil (`--ink`) y el secundario `--ink-2`.
3. **El rojo lacre (`--accent`) solo para la acción principal y errores.** El botón primario es sólido con texto `--on-accent`.
4. **Tipografía de imprenta.** Cormorant Garamond (display) + EB Garamond (cuerpo), itálicas para bajadas, *small caps* con tracking amplio para etiquetas, capitular y marginalia.
5. **Un solo motivo ornamental por familia: rombos/diamantes.** En las reglas SVG, en las esquinas de las placas y en el papel de guarda. No mezclar fleurones, estrellas y arabescos.
6. **El movimiento es tinta, no juguete.** Las líneas se dibujan (`stroke-dashoffset`), los títulos suben 8–10 px y se asientan, las placas se abren desde el centro (`clip-path`). Nada rebota, nada parpadea, nada gira sin motivo. Todo tiene estado final con `prefers-reduced-motion`.
7. **Detalles de imprenta:** grano de papel sutil, viñeta de lámpara, guardas geómetricas entre secciones, barra de progreso de lectura en el masthead, sello de lacre al completar un formulario.

### Advertencias del propio preview (respetarlas)

- Evitar "oro brillante": gradientes, glitter y brillos abaratan el look.
- Evitar sobrecarga ornamental: una sola familia (rombos).
- Evitar historia falsa: nada de "Est. 1890", citas inventadas ni fotos de stock; detalles reales.
- El estilo pide **una paleta fija** en la tienda. Las 5 paletas del preview son un selector de demo; en el e-commerce se elige **una** (recomendación: *Library Green* para tono boticario/clerical; *Velvet Hour* si se quiere más nocturno/bruja).

---

## 2. Tokens medidos en el preview

### 2.1 Paletas (variables por `html[data-palette]`)

| id | Nombre | `--ground` | `--surface` | `--ink` | `--ink-2` | `--gilt` | `--accent` | `--accent-ink` | `--on-accent` |
|---|---|---|---|---|---|---|---|---|---|
| `velvet` | Velvet Hour | `#1D1B2C` | `#27253A` | `#EADBB8` | `#A8A1B9` | `#D2B47A` | `#5E9A98` | `#7FB5B2` | `#1D1B2C` |
| `green` | Library Green | `#111A15` | `#18241D` | `#E8DCC0` | `#A89D84` | `#C49A58` | `#9E3B32` | `#D2685A` | `#E8DCC0` |
| `oxblood` | Oxblood Study | `#1C1412` | `#281B17` | `#EBDCC5` | `#AE9A85` | `#C9A062` | `#A8402F` | `#D97257` | `#EBDCC5` |
| `fog` | Fog Platform | `#191D21` | `#22282D` | `#E5E1D7` | `#9CA3A8` | `#C9A15E` | `#A3473A` | `#D46E5E` | `#E5E1D7` |
| `parchment` | Parchment (claro) | `#EDE3CF` | `#F5EEDF` | `#2A1E16` | `#5C4A3B` | `#7E5F28` | `#8A2A22` | `#8A2A22` | `#F5EEDF` |

**Tokens derivados (calculados con `color-mix`):**

```css
--gilt-hair:  color-mix(in srgb, var(--gilt) 55%, transparent); /* bordes principales, marcos */
--gilt-faint: color-mix(in srgb, var(--gilt) 18%, transparent); /* líneas finas, separadores, outline interior */
```

### 2.2 Easing y motion

```css
--ease-ink:    cubic-bezier(.45, 0, .2, 1);   /* trazos de tinta, reveals de placas */
--ease-settle: cubic-bezier(.2, .7, .2, 1);   /* asentamientos, hover, word-in */
```

| Efecto | Implementación | Duración |
|---|---|---|
| Regla SVG dibujada | `pathLength=1`, `stroke-dasharray:1`, `stroke-dashoffset:1 → 0` | 1.1–1.2 s `--ease-ink`; diamantes (`.fill`) opacity 0→1 a los .9 s |
| Título palabra por palabra | `translateY(8px)`, opacity 0 → final | .7 s `--ease-settle`, delay `.35s + i*60ms` |
| Reveal de texto/bloques | `translateY(10px)` opacity 0 → final | .8 s `--ease-settle`, delay `i*80ms` (stagger; también en opacity/transform) |
| Placa enmarcada | `clip-path: inset(-10px 50% -10px 50%) → inset(-10px)`; hijos `translateY(6px)` opacity 0 → 1 | clip .6 s `--ease-ink` delay `i*90ms`; hijos .5 s `--ease-settle` delay `i*90ms + .45s` |
| Lámpara del hero (`::before`) | `scale(.85)` opacity 0 → 1, radial `gilt 10%` | 1.6 s `--ease-settle` |
| Rayos del arco | `rotate(-18deg) scale(.9)` → 1 | 1.4 s `--ease-settle` |
| Libros del estante | `translateY(16px)` opacity 0 → 1 | .7 s `--ease-settle`, delay `1.1s + i*85ms` |
| Hover placa | `outline-color` sube de `--gilt-faint` a `--gilt-hair`; diamantes `translate(±2px)` | .22 s |
| Hover botón | icono `translateX(4px)`; `::after inset 4px`, borde interno on-accent 22%→55% | .28 s / .2 s; active `translateY(1px)` + inset 6px |
| Hover fila ledger | fondo `gilt 5%` | .2 s |
| Sello de lacre | opacity 0 + `scale(1.15) rotate(-8deg)` → `.on`: opacity 1 `rotate(-8deg)` | .32 s |
| `prefers-reduced-motion` | mata animaciones/transiciones (`1ms !important`), muestra estados finales (`opacity:1`, `clip-path:none`, `stroke-dashoffset:0`) | — |

### 2.3 Tipografía (medida)

| Rol | Fuente | Desktop | Mobile (≤768px) | Notas |
|---|---|---|---|---|
| Display / títulos | **Cormorant Garamond** 500/600 (+ italic 500) | — | — | `font-weight: 600` en h1–h3; `em` → color `--gilt`, sin itálica forzada |
| Cuerpo | **EB Garamond** 400/500 (+ italic 400) | 19px / 1.6 | 18px / 1.6 | `font-variant-numeric: oldstyle-nums proportional-nums`; párrafos `text-wrap: pretty` |
| Small caps (`.sc`) | EB Garamond | 17px, tracking .14em, weight 500, `all-small-caps` | igual | Etiquetas y nav; captions bajan a 15–16px; "Ex Libris" del sello: tracking .3em |
| `h1` | Cormorant | 88px / .98, tracking -.005em | 54px | Palabras animadas `.w`; `em` dorado |
| `h2` | Cormorant | 64px / 1.02 | 42px | En cap. V: 56px (42 mobile) |
| `h3` de placa | Cormorant | 32px / 1.08 | 32px | Títulos de card 24px |
| `.lede` | EB Garamond italic | 21px / 1.55, `--ink-2` | 19px | Bajada del hero |
| `.prose` | EB Garamond | 20px, ancho máx. 36em | 18px | Capitular `.dropcap::first-letter`: 5.1em Cormorant, color gilt; `float:left` |
| Marginalia | EB italic | 17px / 1.5, `--ink-2` | 16px | Números en `--gilt`; columna con borde izq. `--gilt-faint` |
| Filas ledger | item 20px (+small italic 16px), valor 22px Cormorant italic `--gilt` | | item 18 / valor 19 | Puntos guía: radial-gradient 1px `--ink-2` / 7px repeat-x |
| Input | EB Garamond 21px | | igual | Placeholder italic `--ink-2` |

### 2.4 Layout, espaciado, formas

- `.wrap`: `max-width: 1160px; margin: 0 auto; padding: 0 var(--pad-x)`; `--pad-x: 64px` (22px mobile).
- Masthead: sticky, alto 76px (64px mobile), borde inferior de 1px `--gilt-faint` con barra de progreso `--gilt` (`transform: scaleX(0..1)`).
- Secciones capítulo: `padding: 120px 0` (64px mobile); encabezado centrado con `.sc` + h2 + regla; `margin-bottom: 64px` (40px mobile).
- Hero: grid `1.08fr .92fr`, gap 48px, `min-height: 528px`, `padding-top: 22px; padding-bottom: 76px`; mobile 1 columna, gap 36, pt 40, pb 56.
- Botones: alto 50px, padding 0 30px, radius **0**, small caps 18px tracking .14em, gap 10px; en masthead alto 42px, padding 0 22px, 16px. Ghost: borde `--gilt-hair`, texto `--gilt`. Primario: fondo `--accent`, texto `--on-accent`.
- Placas: fondo `--surface`; `border: 1px solid var(--gilt-hair)`; `outline: 1px solid var(--gilt-faint); outline-offset: -7px`; diamantes de 7×7px `--gilt` rotados 45° en esquinas sup-izq e inf-der (`top/left: -4px`, `bottom/right: -4px`); padding 36px 34px (28/24 mobile); radius 0.
- `roundel`: círculo 44px con doble aro (`--gilt-hair` + `--gilt-faint`), usado para el botón de índice mobile.
- Ventana tipo arco (`.window`): `border-radius: 999px 999px 0 0 / 46% 46% 0 0`, borde `--gilt-hair`, aro interior `--gilt-faint` a 6px, fondo radial `gilt 9%`; alto mín. 250px; espécimen tipográfico de 150px (110 en mobile).
- Papel de guarda (`.endpaper`): franja de 56px con patrón SVG `lattice` 28×28 (rombo `M14 0 L28 14 L14 28 L0 14 Z` y rombo interior), stroke `currentColor` con opacidad .22; bordes sup/inf `--gilt-faint`.
- Grano de papel: `body::before` fijo, `inset:0`, `pointer-events:none`, `z-index:100`, opacidad .07, `mix-blend-mode: overlay`, `feTurbulence` (baseFrequency .9, octaves 3) en data URI SVG 160×160. En modo claro: opacidad .09 y `multiply`.
- Foco: `outline: 1px solid var(--gilt); outline-offset: 3px` en `:focus-visible`. Selección: fondo `--gilt-faint`, color `--ink`.
- Radios: **0** en todo (botones, placas, inputs); solo son circulares roundel, swatches y sello.
- Breakpoint único: `@media (max-width: 768px)`.

### 2.5 Estructura del preview (secciones)

| # | Sección | Contenido / patrón |
|---|---|---|
| — | Masthead | Emblema redondo + nombre; nav 4 links en `.sc`; botón ghost "Make it yours →"; botón roundel hamburguesa solo mobile; barra de progreso; índice mobile desplegable (grid-rows 0fr→1fr) |
| — | Hero (frontispicio) | Eyebrow `.sc` con rombo; h1 con palabras animadas y `em`; regla corta; lede itálico; 2 CTAs; imprint `.sc` con rombos; columna derecha: ilustración SVG en arco (400×470) + epígrafe vivo (`aria-live="polite"`) que cambia al hacer click en los libros |
| — | Endpaper | Franja de rombos |
| I | "A library after dark" | Prosa con capitular + 3 marginales numeradas |
| II | "Four things doing all the work" | Grid de placas: 1 alta (2 filas) con ventana de espécimen tipográfico, 2 simples (swatches de paleta / marco de muestra), 1 ancha con demo de regla + botón "Draw it again" |
| III | "Who it's for" | "Ledger": filas con puntos guía y valor en itálica dorada; columna derecha de advertencia con lista |
| IV | "Pick your hour" | 5 cards-botón de paleta (chip 108px con icono Phosphor + 4 dots de color, nombre, desc, "Now reading"); dock fijo abajo-derecha con swatches circulares |
| V | "Every good book has an owner" | Form tipo bookplate: label `.sc`, input subrayado, botón primario + placa "Ex Libris" con nombre en vivo y sello de lacre SVG que aparece al enviar |
| — | Colofón (footer) | Regla, marca centrada, nota "Set in …", links `.ulink` (subrayado que se redibuja), año romano |

Interacciones JS del preview (referencia): IntersectionObserver agrega `.is-inked` a `.rule, .reveal, .dropcap` (threshold .2) y a las `.reveal-plate` observando su contenedor (threshold .1; el clip-path a ancho 0 no cuenta como visible); `#heroRule` se marca a los 750 ms; replay de regla; progreso de scroll; índice mobile; formulario + sello; selector de paleta. En la tienda **no** se replica el selector de paletas.

---

## 3. Traducción a la tienda de pociones (sección por sección)

Paleta recomendada por defecto: **Library Green** (`#111A15` / `#18241D` / `#C49A58` / `#9E3B32`). Alternativa si el dueño quiere un tono más noctámbulo y menos "boticario": **Velvet Hour**. La paleta se decide una vez y queda fija (sin dock).

| Preview | En `ecommerce-pociones` | Componentes del proyecto |
|---|---|---|
| Masthead | `Masthead` sticky: emblema propio (luna/alfaquín/botella) + nombre de la marca (PENDIENTE nombre), nav `.sc`: "Catálogo", "La botica", "El gabinete", "El club"; botón ghost "Ver catálogo" o roundel de bolsa con contador; roundel hamburguesa en mobile (índice desplegable o `Sheet`). Barra de progreso `--gilt` abajo | `Sheet` (mobile), `Button` o clases `.btn`, `lucide-react` (`Menu`, `X`, `ShoppingBag`, `ArrowRight`) |
| Hero | `Hero`: eyebrow "Un gabinete de pociones decorativas"; h1 con `em` dorado, p. ej. **"Pociones que *guardan la noche*."** (debe incluir la palabra "Pociones" para el smoke test actual); lede itálico; CTA primario **"Ver el catálogo"** (`--accent`) + ghost **"Conocer la botica"**; imprint `.sc` con rombos ("Ediciones limitadas ◆ Hechas a mano ◆ ..."). Columna derecha: **ilustración SVG propia** en arco (gabinete/estante de botellas, luna, vela, hierbas) 400×470, solo líneas de 1px `--gilt`/`--gilt-hair` y relleno `--surface`; animación de trazo + aparición. **Partículas:** capa canvas de polvo dorado detrás del contenido del hero (ver §4.4) | `Particles` (Magic UI), `useReducedMotion` (motion/react) |
| Endpaper | Igual: franja de guardas entre hero y capítulo I (y opcionalmente antes del footer) | SVG inline server |
| Cap. I "La botica" | Manifiesto breve de la marca: capitular + 2–3 párrafos + 3 marginales numeradas (ej.: proceso, materiales, serie numerada). Copy real del negocio; nada de historia inventada | Server component, CSS puro |
| Cap. II "El catálogo" | Grid de placas de producto (3 col: 1 producto destacado alto + 2 placas + 1 placa ancha; mobile 1 col). Cada placa: epígrafe `.sc` "Edición I — Nombre" (PENDIENTE nombres reales), `h3` nombre, desc itálica, precio en itálica display dorada, botón "Agregar" (ghost o primario). Imagen real del producto cuando exista; si no, **placeholder explícito** dentro de ventana/arco marcado como pendiente (no inventar productos ni precios). Hover: borde + diamantes; reveal por placa. **Sin partículas** | `next/image`, `PlateFrame` propio, datos luego desde backend |
| Cap. III "El gabinete" | Filas ledger con puntos: promesas verificables (ej. "Hechas a mano en lotes pequeños", "Pintadas y selladas a mano", …PENDIENTE confirmar) + columna "Lo que no vas a encontrar" (glitter, rellenos industriales, etc. — PENDIENTE confirmar) | Server |
| Cap. IV "Las ediciones" | Reutilizar el patrón de 5 cards (chip 108px + nombre + desc + estado) como **5 ediciones/colecciones** de la botica (ej. Luna Nueva, Aquelarre, … PENDIENTE) que filtran o enlazan al catálogo. Sin dock ni cambio de paleta; el chip lleva color/motivo de la edición, no un icono genérico | Client mínimo para filtro/enlaces |
| Cap. V "El club de la botica" | Newsletter/lista de espera con bookplate: input subrayado "Tu nombre" + botón primario "Sellar mi lugar" + sello de lacre (SVG propio, `--accent` + inicial en `--on-accent`) al confirmar; copy de éxito/error con `aria-live="polite"`; validación y foco. El sello también sirve de precedente para "Agregado" / confirmación de pedido, pero en checkout el feedback es sobrio | `Input`, `Label`, `Button`, `sonner` opcional |
| Colofón | Footer: regla, emblema + marca, nota "Compuesto en Cormorant Garamond y EB Garamond. Hecho en tu navegador.", links `.sc` con `.ulink`, año romano "MMXXVI" | Server |
| Dock de paletas | **No se usa.** Paleta fija | — |

### Páginas que el preview no cubre (carrito / producto / checkout)

- Mantener tipografía, tokens, foco y placas; **sin animaciones decorativas ni partículas** en ficha, carrito y checkout (regla de `DESIGN.md`).
- Ficha de producto: `h1` Cormorant 48–64px, precio en itálica dorada, galería sobria con marco de placa simple, botón primario `--accent` alto 50px, ficha técnica con filas ledger simples.
- Carrito: `Sheet` existente (o página) con placas simples, filetes `--gilt-faint`, total con `.ledger-h`; estados vacíos con copy honesto.
- Checkout: inputs subrayados como el bookplate (sin ornamento pesado), mensajes de error `--accent-ink`, foco `--gilt`; sin canvas/efectos.

### Uso de Magic UI / shadcn ya instalados

- **Usar:** `Particles` (solo hero), `Button`/`Input`/`Label`/`Sheet`/`Separator`/`Skeleton`/`Sonner` como base con tokens re-mapeados.
- **No usar en esta dirección:** `SparklesText` (destellos = glitter), `AuroraText` (gradiente brillante), `Meteors` (estelas juguetonas), `Floating3DParticles` (look 3D/juguete), `ShimmerButton` (barrido brillante sobre CTA). Todos contradicen "oro plano, cero gradientes brillantes, nada que parpadee". `MagicCard` (spotlight) queda descartado por la misma razón.
- `particles.tsx` **no** chequea `prefers-reduced-motion` internamente: el wrapper debe usar `useReducedMotion()` de `motion/react` y no montar el canvas si está activo (además `motion-reduce:hidden` como red de seguridad).

---

## 4. Plan de implementación en `ecommerce-pociones`

Proyecto actual: Next 16.5.2 (App Router, `src/`), React 19.3.1, Tailwind CSS v4 (`@import "tailwindcss"` en `src/app/globals.css`), shadcn 4.24.1 preset base-nova, `motion` 15, `lucide-react`, `@playwright/test`. No hay backend de comercio ni productos reales todavía.

### 4.1 Fuentes (`src/app/layout.tsx`)

```tsx
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const body = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
```

- `<html lang="es" className={`${display.variable} ${body.variable} h-full antialiased`}>` (Geist puede quedarse o quitarse; ya no se usa en la UI).
- Metadata real: título "Pociones de bruja — Botica de pociones decorativas" (ajustar al nombre final) y `description` en español.

### 4.2 Tokens en `src/app/globals.css`

Agregar debajo de `@import`s (antes de `@theme inline`), con paleta fija (ejemplo Library Green; cambiar el bloque si se elige Velvet):

```css
@property --ground { syntax: "<color>"; inherits: true; initial-value: #111A15; }
@property --surface { syntax: "<color>"; inherits: true; initial-value: #18241D; }
@property --ink { syntax: "<color>"; inherits: true; initial-value: #E8DCC0; }
@property --ink-2 { syntax: "<color>"; inherits: true; initial-value: #A89D84; }
@property --gilt { syntax: "<color>"; inherits: true; initial-value: #C49A58; }
@property --accent { syntax: "<color>"; inherits: true; initial-value: #9E3B32; }
@property --accent-ink { syntax: "<color>"; inherits: true; initial-value: #D2685A; }
@property --on-accent { syntax: "<color>"; inherits: true; initial-value: #E8DCC0; }

:root {
  --ground: #111A15; --surface: #18241D; --ink: #E8DCC0; --ink-2: #A89D84;
  --gilt: #C49A58; --accent: #9E3B32; --accent-ink: #D2685A; --on-accent: #E8DCC0;
  --gilt-hair: color-mix(in srgb, var(--gilt) 55%, transparent);
  --gilt-faint: color-mix(in srgb, var(--gilt) 18%, transparent);
  --ease-ink: cubic-bezier(.45, 0, .2, 1);
  --ease-settle: cubic-bezier(.2, .7, .2, 1);
  --pad-x: 64px;
}
@media (max-width: 768px) { :root { --pad-x: 22px; } }
```

En `@theme inline` agregar los mapeos para utilidades Tailwind y para que los componentes shadcn hereden:

```css
@theme inline {
  --color-ground: var(--ground);
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-ink-2: var(--ink-2);
  --color-gilt: var(--gilt);
  --color-accent-ink: var(--accent-ink);
  --color-on-accent: var(--on-accent);
  --font-display: var(--font-cormorant), "Garamond", serif;
  --font-body: var(--font-eb-garamond), "Garamond", serif;
  /* ...mapeos existentes... */
}
```

- Como la tienda es solo dark (paleta fija), **redefinir los tokens shadcn en `:root`** (no en `.dark`, que hoy no se aplica): `--background: var(--ground); --foreground: var(--ink); --card: var(--surface); --card-foreground: var(--ink); --popover: var(--surface); --popover-foreground: var(--ink); --primary: var(--accent); --primary-foreground: var(--on-accent); --secondary: var(--surface); --secondary-foreground: var(--ink); --muted: var(--surface); --muted-foreground: var(--ink-2); --border: var(--gilt-faint); --input: var(--gilt-hair); --ring: var(--gilt); --accent: color-mix(in srgb, var(--gilt) 12%, transparent); --accent-foreground: var(--ink); --destructive: var(--accent-ink); --radius: 0px;` (revisar que `--accent` de shadcn no pise el `--accent` lacre usado por nuestras utilidades: usar `var(--accent)` en CSS propio y `bg-primary` para botones shadcn; si hay colisión, renombrar el token shadcn a otro valor o usar `--seal`).
- CSS base: `body { background: var(--ground); color: var(--ink); font-family: var(--font-body); font-size: 19px; line-height: 1.6; font-variant-numeric: oldstyle-nums proportional-nums; -webkit-font-smoothing: antialiased; }` (+ 18px en mobile); `html { scroll-behavior: smooth; }`; `p { text-wrap: pretty; }`; `::selection`; `:focus-visible`; grano `body::before` (data URI `feTurbulence` del preview, opacidad .07, overlay, `z-index:100`, `pointer-events:none`); `@media (prefers-reduced-motion: reduce)` con el bloque completo del preview.
- Utilidades: `.sc` (small caps), `.wrap`, `.rule`, `.rule.short`, `.btn`, `.btn-primary`, `.btn-ghost`, `.plate` + diamantes, `.reveal`, `.reveal-plate`, `.ulink`, `.ledger-*`, `.window`, `.field`, `.seal`, `.endpaper`, keyframes `draw`, `wordIn`, `lamp`, `raysIn`, `appear`, `bookIn`, `redraw`. Tomar los valores exactos de `docs/rea-dark-academia/evidencia/estilos-preview.css` (no hace falta reinventarlos).

### 4.3 Archivos y componentes sugeridos

```
src/app/globals.css                 tokens, base, utilidades y keyframes
src/app/layout.tsx                  fuentes + metadata + lang="es"
src/app/page.tsx                    composición server de la home
src/hooks/use-inked.ts              IntersectionObserver + prefers-reduced-motion
src/components/site/ink-rule.tsx        regla SVG animada (client, variantes short/long)
src/components/site/plate-frame.tsx     marco con doble línea y diamantes
src/components/site/masthead.tsx        header sticky + progreso + índice mobile (client)
src/components/site/endpaper.tsx        franja de guardas SVG
src/components/site/hero.tsx            frontispicio (server) + HeroDust (client) + HeroCabinet (SVG)
src/components/site/hero-dust.tsx       wrapper de Particles con useReducedMotion (client)
src/components/site/section-head.tsx    eyebrow + h2 + regla
src/components/site/manifesto.tsx       capítulo I
src/components/site/product-plates.tsx  capítulo II (datos placeholder explícitos)
src/components/site/ledger.tsx          capítulo III
src/components/site/editions.tsx        capítulo IV
src/components/site/bookplate-form.tsx  capítulo V (client)
src/components/site/colophon.tsx        footer
```

Reglas de arquitectura:

- Por defecto **Server Components**; `"use client"` solo en islas: `masthead`, `ink-rule`/hook de reveal, `bookplate-form`, `hero-dust` (y filtro de ediciones si aplica).
- El reveal por scroll se puede concentrar en `use-inked.ts` (`useInked<T>()` que devuelve `{ ref, inked }`, escucha `matchMedia("(prefers-reduced-motion: reduce)")` y desconecta el observer al entrar). Para placas con `clip-path`, observar el **contenedor** y marcar los hijos `.reveal-plate` (igual que el preview) por el problema de intersección con ancho 0 en Chrome.
- Regla SVG (patrón): `viewBox="0 0 400 12"` (o `0 0 120 12` short), `preserveAspectRatio="none"`, `aria-hidden="true"`, dos paths `M194 6 H8` / `M206 6 H392` con `pathLength={1}`, y el path `.fill` con tres rombos (`M0 6 L4 2 L8 6 L4 10 Z`, `M392 6 L396 2 L400 6 L396 10 Z`, `M200 1 L205 6 L200 11 L195 6 Z`). En React usar `pathLength={1}`.
- Copy del hero con palabras `<span className="w" style={{ "--i": 0 }}>`; `--i` en CSS custom property requiere cast `as React.CSSProperties`.
- Ilustración del arco: crear SVG propio (botellas de pociones en estantes dentro de un arco, luna, vela, hierbas); conservar el lenguaje (viewBox 400×470, trazo 1px, `vector-effect: non-scaling-stroke`, animaciones `draw`/`appear`/`raysIn`/`bookIn`, `role="img"` + `aria-label` en español). **No reutilizar el SVG del preview.**

### 4.4 Partículas en el hero (excepción aprobada en `DESIGN.md`)

El preview **no** tiene partículas: es un agregado nuestro para cumplir el brief ("pociones decorativas con partículas en movimiento") sin romper la dirección de arte:

- Un solo `Particles` de Magic UI en el hero, detrás del contenido (`z-0`, contenido `z-10`), `aria-hidden`, `pointer-events-none`, `opacity` moderada (~.6–.75). Color: el `--gilt` de la paleta en hex (`#C49A58` en Library Green) para que parezca polvo de oro/latón, no neón.
- Configuración inicial sugerida (ajustar mirando en navegador): `quantity={48}` `staticity={60}` `ease={60}` `size={0.35}` `vx={0}` `vy={-0.03}` `refresh={false}`.
- Wrapper client obligatorio:

```tsx
"use client";
import { useReducedMotion } from "motion/react";
import { Particles } from "@/components/ui/particles";

export function HeroDust({ color = "#C49A58" }: { color?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 opacity-70 motion-reduce:hidden">
      <Particles className="absolute inset-0" quantity={48} staticity={60} ease={60} size={0.35} color={color} vx={0} vy={-0.03} refresh={false} />
    </div>
  );
}
```

- El hero debe ser `position: relative; overflow: hidden` y tener el fondo `--ground`; las partículas nunca tapan texto ni CTAs (el canvas va primero en el DOM, con z-index menor).
- Prohibido en ficha de producto, carrito y checkout; no agregar partículas en capítulos II–V ni en el footer. No sumar `SparklesText`/`AuroraText`/`Meteors`/`Floating3DParticles`/`ShimmerButton`.

### 4.5 Orden de trabajo

1. Leer `AGENTS.md`, `DESIGN.md` y este documento. Confirmar con el dueño (o dejar marcado PENDIENTE): nombre de marca, paleta (Library Green por defecto), lista de productos/precios reales o placeholders visibles.
2. `layout.tsx`: fuentes + metadata + `lang="es"`.
3. `globals.css`: tokens + base + utilidades + keyframes + reduced motion (tomar valores de `evidencia/estilos-preview.css`).
4. `ink-rule`, `plate-frame`, `endpaper`, `section-head`, `colophon` (átomos).
5. `masthead` + `hero` + `hero-dust` + `hero-cabinet` (SVG propio) → captura y revisar en 1440/1024/768/390.
6. Capítulos I–V con datos placeholder explícitos (sin inventar productos/precios/historia).
7. Accesibilidad y motion: foco visible, contraste AA (verificar `--ink-2` sobre `--surface` en textos chicos; `--gilt` sobre `--ground` para epígrafes), `prefers-reduced-motion`, `aria-live` en epígrafe del arco y form.
8. Tests y verificación: actualizar `tests/e2e/smoke.spec.ts` (h1 contiene "Pociones"; CTA "Ver el catálogo" visible) y agregar `tests/e2e/home.spec.ts` con: secciones y encabezados presentes; a 390px sin scroll horizontal (`document.documentElement.scrollWidth <= innerWidth`); con `reducedMotion: "reduce"` no hay canvas de partículas y el contenido `.reveal` es visible; foco visible en CTA. Ejecutar `npm run lint`, `npm run typecheck`, `npm run build`, `CI=1 npm run test:e2e`.
9. Actualizar `DESIGN.md` (identidad aprobada, paleta elegida, reglas nuevas) y `README.md`.

---

## 5. Checklist de aceptación

- [ ] Una sola paleta fija aplicada por tokens; sin selector de paletas ni dock.
- [ ] Cormorant Garamond + EB Garamond cargadas con `next/font`; títulos en display, cuerpo EB, etiquetas en small caps con tracking .14em.
- [ ] Radios 0 en botones, placas e inputs; foco `1px --gilt` offset 3px; selección `--gilt-faint`.
- [ ] Botón primario `--accent` con texto `--on-accent`; ghost con borde `--gilt-hair` y texto `--gilt`; altura 50px (42px en masthead).
- [ ] Placas con doble línea (border `--gilt-hair` + outline `--gilt-faint` a -7px) y diamantes en esquinas opuestas que se desplazan ±2px en hover/focus.
- [ ] Reglas SVG que se dibujan al entrar en viewport; sin animaciones en loop; nada rebota.
- [ ] Hero: H1 88px desktop / 54px mobile con `em` dorado; palabras con word-in; lámpara radial y viñeta; ilustración propia en arco; partículas solo ahí (y ausentes con reduced motion).
- [ ] Endpaper de rombos entre hero y capítulo I.
- [ ] Capítulos numerados en romano, encabezados centrados con h2 64/42; prosa con capitular y marginalia; ledger con puntos guía; placas de producto; bookplate con sello de lacre.
- [ ] Footer colofón con nota tipográfica y año romano.
- [ ] `prefers-reduced-motion`: estados finales visibles, sin transiciones, sin canvas.
- [ ] Sin partículas ni ornamentos pesados en producto/carrito/checkout; sin `SparklesText`/`AuroraText`/`Meteors`/`ShimmerButton`/`MagicCard`.
- [ ] Copy real o placeholder marcado PENDIENTE; sin historia inventada; sin productos/precios ficticios presentados como reales.
- [ ] `lint`, `typecheck`, `build`, `test:e2e` en verde; sin overflow horizontal a 390px.

---

## 6. Prompt listo para la próxima sesión

> Construí la home (y la base de la tienda) de nuestro e-commerce de **pociones de bruja decorativas con partículas en movimiento** en este proyecto (`ecommerce-pociones`), siguiendo la dirección de arte **Dark Academia** documentada en `docs/rea-dark-academia/INSTRUCCIONES-ecommerce-pociones.md` y la evidencia en `docs/rea-dark-academia/evidencia/` (capturas 1440 y 390, `estilos-preview.css`, `dom-desktop.html`).
>
> Antes de codear leé `AGENTS.md` y `DESIGN.md`. Usá la paleta fija **Library Green** (si no te indico otra), fuentes Cormorant Garamond + EB Garamond con `next/font`, y los tokens/utilitarios del documento (no copies textos, SVG ni código del preview; la ilustración del arco y el sello de lacre son propios).
>
> Implementá: masthead sticky con barra de progreso y menú mobile; hero frontispicio con H1 que incluya "Pociones", `em` dorado, bajada itálica, CTA primario "Ver el catálogo" y ghost "Conocer la botica", ilustración SVG propia en arco y **partículas solo en el hero** usando `Particles` de Magic UI detrás del contenido, desactivadas con `useReducedMotion`; franja de guardas; capítulo I manifiesto con capitular y marginalia; capítulo II catálogo en placas con datos placeholder explícitos (PENDIENTE: sin inventar productos, precios ni historia); capítulo III ledger; capítulo IV 5 ediciones/colecciones; capítulo V newsletter con bookplate y sello de lacre; colofón. Nada de SparklesText, AuroraText, Meteors, Floating3DParticles, ShimmerButton ni MagicCard: el oro es plano y el movimiento es tinta (nada brillante ni juguetón). Sin partículas en producto/carrito/checkout.
>
> Respetá arquitectura server-first (islas client mínimas), `prefers-reduced-motion`, foco visible y accesibilidad. Actualizá `tests/e2e/smoke.spec.ts` y agregá `tests/e2e/home.spec.ts` (390px sin overflow horizontal, reduced motion sin canvas y contenido visible, CTA y secciones presentes). Actualizá `DESIGN.md` y `README.md`. Verificá con `npm run lint`, `npm run typecheck`, `npm run build` y `CI=1 npm run test:e2e`, y contame qué quedó PENDIENTE de contenido real.

---

## 7. Pendientes / decisiones del dueño

- Nombre de marca, emblema/logo y dominio.
- Paleta definitiva: **Library Green** (recomendada) o **Velvet Hour** (u otra de la tabla).
- Catálogo real: nombres, descripciones, precios, fotos/ilustraciones de cada poción y stock.
- Copy verificable para capítulo I, ledger (promesas reales) y ediciones/colecciones.
- Formulario del club: destino de los datos (proveedor de email) y texto legal.
- Alcance de comercio: catálogo + carrito + checkout (Mercado Pago / Stripe), envíos y panel admin — no forma parte de este análisis y se define en la próxima etapa.
- La skill paga de skillsui.app no fue adquirida; si se quiere el `SKILL.md`/`DESIGN.md` originales, descargarlos con la suscripción.
