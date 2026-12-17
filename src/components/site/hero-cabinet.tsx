import type { CSSProperties } from "react";

/**
 * Ilustración propia del frontispicio: un gabinete de pociones dentro de un
 * arco (400×470). Solo líneas de 1px, rellenos planos y rombos como ornamento.
 * Las animaciones de trazo y aparición viven en globals.css (clases .arch ...).
 */
export function HeroCabinet() {
  return (
    <svg
      className="arch"
      viewBox="0 0 400 470"
      role="img"
      aria-label="Ilustración de un gabinete de pociones en arco: estantes con botellas de distintos tamaños, una luna, una vela encendida y un manojo de hierbas."
    >
      <defs>
        <radialGradient id="cabinet-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--gilt)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--gilt)" stopOpacity="0" />
        </radialGradient>
        <clipPath id="clip-flask-a">
          <circle cx="89" cy="231" r="28" />
        </clipPath>
        <clipPath id="clip-flask-b">
          <circle cx="290" cy="378" r="25" />
        </clipPath>
        <clipPath id="clip-belly">
          <path d="M84 344 h16 c14 3 26 14 26 30 v16 a14 14 0 0 1 -14 14 h-40 a14 14 0 0 1 -14 -14 v-16 c0 -16 12 -27 26 -30 z" />
        </clipPath>
      </defs>

      {/* interior */}
      <path
        className="interior"
        d="M22 460 V190 A178 178 0 0 1 378 190 V460 Z"
      />

      {/* estrellas sueltas */}
      <g className="pop" style={{ "--d": "1.2s" } as CSSProperties}>
        <path className="solid" d="M150 92 l3 4 -3 4 -3 -4 z" opacity=".6" />
        <path className="solid" d="M262 132 l3 4 -3 4 -3 -4 z" opacity=".55" />
        <path className="solid" d="M126 168 l2.5 3.5 -2.5 3.5 -2.5 -3.5 z" opacity=".5" />
        <path className="solid" d="M282 172 l2.5 3.5 -2.5 3.5 -2.5 -3.5 z" opacity=".5" />
      </g>

      {/* rayos detrás de la luna */}
      <g className="rays">
        <line x1="200" y1="62" x2="200" y2="42" />
        <line x1="223" y1="78" x2="232" y2="62" />
        <line x1="177" y1="78" x2="168" y2="62" />
        <line x1="240" y1="95" x2="254" y2="87" />
        <line x1="160" y1="95" x2="146" y2="87" />
        <line x1="246" y1="118" x2="264" y2="118" />
        <line x1="154" y1="118" x2="136" y2="118" />
      </g>

      {/* luna creciente */}
      <g className="pop" style={{ "--d": ".7s" } as CSSProperties}>
        <circle
          cx="200"
          cy="118"
          r="34"
          fill="color-mix(in srgb, var(--gilt) 10%, transparent)"
          stroke="var(--gilt)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="212"
          cy="114"
          r="27"
          fill="color-mix(in srgb, var(--surface) 70%, var(--ground))"
          stroke="var(--gilt-hair)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      {/* estantes */}
      <line className="hair" x1="44" y1="260" x2="356" y2="260" />
      <line className="hair" x1="44" y1="266" x2="356" y2="266" />
      <line className="hair" x1="44" y1="404" x2="356" y2="404" />
      <line className="hair" x1="44" y1="410" x2="356" y2="410" />
      <line className="hair" x1="44" y1="446" x2="356" y2="446" />

      {/* --- estante superior --- */}
      {/* frasco redondo con líquido */}
      <g className="pop-up" style={{ "--d": "1.05s" } as CSSProperties}>
        <rect className="hair" x="78" y="168" width="22" height="10" rx="2" />
        <line className="line" x1="82" y1="178" x2="82" y2="204" />
        <line className="line" x1="96" y1="178" x2="96" y2="204" />
        <g clipPath="url(#clip-flask-a)">
          <rect
            x="55"
            y="238"
            width="70"
            height="30"
            fill="color-mix(in srgb, var(--seal) 35%, var(--surface))"
          />
          <line className="line" x1="58" y1="238" x2="120" y2="238" />
        </g>
        <circle className="hair" cx="89" cy="231" r="29" />
        <path className="solid" d="M89 214 l4 5 -4 5 -4 -5 z" opacity=".8" />
        <circle cx="78" cy="248" r="2" fill="var(--gilt)" opacity=".5" />
      </g>

      {/* botella rectangular mediana */}
      <g className="pop-up" style={{ "--d": "1.15s" } as CSSProperties}>
        <rect className="hair" x="136" y="176" width="16" height="8" rx="2" />
        <rect className="line" x="134" y="184" width="20" height="10" rx="1" />
        <rect className="hair" x="130" y="194" width="28" height="66" rx="5" />
        <rect
          x="131"
          y="224"
          width="26"
          height="35"
          rx="4"
          fill="color-mix(in srgb, var(--gilt) 28%, var(--surface))"
        />
        <path className="line" d="M131 224 H157" />
        <rect className="hair" x="136" y="228" width="16" height="18" rx="1" />
        <line className="hair" x1="139" y1="234" x2="149" y2="234" />
        <line className="hair" x1="139" y1="239" x2="146" y2="239" />
      </g>

      {/* frasco pequeño con tapa */}
      <g className="pop-up" style={{ "--d": "1.35s" } as CSSProperties}>
        <rect className="hair" x="250" y="232" width="34" height="8" rx="2" />
        <rect className="line" x="254" y="240" width="26" height="20" rx="4" />
        <rect
          x="255"
          y="251"
          width="24"
          height="8"
          rx="3"
          fill="color-mix(in srgb, var(--ink-2) 26%, var(--surface))"
        />
      </g>

      {/* botella alta y delgada */}
      <g className="pop-up" style={{ "--d": "1.25s" } as CSSProperties}>
        <circle className="hair" cx="317" cy="156" r="7" />
        <rect className="line" x="309" y="164" width="16" height="20" rx="2" />
        <path
          className="hair"
          d="M306 184 h22 v67 a9 9 0 0 1 -9 9 h-4 a9 9 0 0 1 -9 -9 z"
        />
        <path
          d="M307 214 h20 v37 a9 9 0 0 1 -8 9 h-4 a9 9 0 0 1 -8 -9 z"
          fill="color-mix(in srgb, var(--seal) 32%, var(--surface))"
        />
        <path className="line" d="M307 214 H327" />
        <path className="solid" d="M317 194 l5 6 -5 6 -5 -6 z" opacity=".8" />
        <circle cx="313" cy="238" r="1.8" fill="var(--gilt)" opacity=".5" />
        <circle cx="321" cy="228" r="1.4" fill="var(--gilt)" opacity=".5" />
      </g>

      {/* --- estante inferior --- */}
      {/* botella de gran vientre */}
      <g className="pop-up" style={{ "--d": "1.45s" } as CSSProperties}>
        <rect className="hair" x="82" y="324" width="20" height="10" rx="2" />
        <g clipPath="url(#clip-belly)">
          <rect
            x="50"
            y="374"
            width="84"
            height="34"
            fill="color-mix(in srgb, var(--seal) 30%, var(--surface))"
          />
          <line className="line" x1="50" y1="374" x2="134" y2="374" />
        </g>
        <path
          className="line"
          d="M84 334 h16 v10 c14 3 26 14 26 30 v16 a14 14 0 0 1 -14 14 h-40 a14 14 0 0 1 -14 -14 v-16 c0 -16 12 -27 26 -30 z"
        />
        <rect className="hair" x="74" y="352" width="36" height="24" rx="2" />
        <path className="solid" d="M92 356 l6 8 -6 8 -6 -8 z" opacity=".85" />
      </g>

      {/* vela encendida */}
      <g className="pop-up" style={{ "--d": "1.55s" } as CSSProperties}>
        <circle cx="174" cy="338" r="30" fill="url(#cabinet-glow)" />
        <rect className="hair" x="164" y="352" width="20" height="52" rx="2" />
        <path
          d="M165 390 h18 v12 a2 2 0 0 1 -2 2 h-14 a2 2 0 0 1 -2 -2 z"
          fill="color-mix(in srgb, var(--ink) 22%, var(--surface))"
        />
        <line className="line" x1="174" y1="352" x2="174" y2="344" />
        <path className="solid" d="M174 326 c7 8 6 14 0 18 c-6 -4 -7 -10 0 -18 z" />
        <line className="hair" x1="158" y1="352" x2="190" y2="352" />
      </g>

      {/* dos viales pequeños */}
      <g className="pop-up" style={{ "--d": "1.65s" } as CSSProperties}>
        <rect className="hair" x="218" y="362" width="14" height="8" rx="2" />
        <rect className="line" x="216" y="370" width="18" height="34" rx="4" />
        <rect
          x="217"
          y="386"
          width="16"
          height="17"
          rx="3"
          fill="color-mix(in srgb, var(--gilt) 28%, var(--surface))"
        />
        <rect className="hair" x="238" y="373" width="12" height="7" rx="2" />
        <rect className="hair" x="236" y="380" width="16" height="24" rx="4" />
        <rect
          x="237"
          y="392"
          width="14"
          height="11"
          rx="3"
          fill="color-mix(in srgb, var(--accent-ink, var(--seal-ink)) 34%, var(--surface))"
        />
      </g>

      {/* matraz de fondo redondo */}
      <g className="pop-up" style={{ "--d": "1.75s" } as CSSProperties}>
        <rect className="hair" x="282" y="330" width="16" height="10" rx="2" />
        <line className="line" x1="285" y1="340" x2="285" y2="353" />
        <line className="line" x1="295" y1="340" x2="295" y2="353" />
        <g clipPath="url(#clip-flask-b)">
          <rect
            x="262"
            y="386"
            width="56"
            height="44"
            fill="color-mix(in srgb, var(--seal) 34%, var(--surface))"
          />
          <line className="line" x1="262" y1="386" x2="318" y2="386" />
        </g>
        <circle className="hair" cx="290" cy="378" r="26" />
        <circle cx="280" cy="394" r="2" fill="var(--gilt)" opacity=".55" />
        <circle cx="298" cy="388" r="1.5" fill="var(--gilt)" opacity=".45" />
      </g>

      {/* manojo de hierbas atado */}
      <g className="pop" style={{ "--d": "1.85s" } as CSSProperties}>
        <path className="hair" d="M344 404 C340 380 338 366 330 346" />
        <path className="hair" d="M346 404 C348 376 352 362 358 344" />
        <path className="hair" d="M345 404 C345 380 344 366 344 344" />
        <ellipse
          cx="329"
          cy="342"
          rx="5"
          ry="10"
          transform="rotate(-28 329 342)"
          fill="color-mix(in srgb, var(--seal) 34%, var(--surface))"
          stroke="var(--gilt-hair)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          cx="359"
          cy="340"
          rx="5"
          ry="10"
          transform="rotate(24 359 340)"
          fill="color-mix(in srgb, var(--seal) 28%, var(--surface))"
          stroke="var(--gilt-hair)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <ellipse
          cx="344"
          cy="336"
          rx="5"
          ry="11"
          fill="color-mix(in srgb, var(--seal) 24%, var(--surface))"
          stroke="var(--gilt-hair)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <rect className="hair" x="338" y="382" width="14" height="9" rx="2" />
      </g>

      {/* marco en arco (se dibuja al cargar) */}
      <path
        className="frame"
        pathLength={1}
        d="M20 462 V190 A180 180 0 0 1 380 190 V462 Z"
      />
      <path
        className="frame inner"
        pathLength={1}
        d="M30 452 V190 A170 170 0 0 1 370 190 V452 Z"
      />
    </svg>
  );
}
