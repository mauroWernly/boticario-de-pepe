/**
 * Franja de guardas: rombos enlazados (patrón SVG propio de 28×28).
 */
export function Endpaper() {
  return (
    <div className="endpaper" aria-hidden="true">
      <svg width="100%" height="100%" focusable="false">
        <defs>
          <pattern
            id="endpaper-lattice"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M14 0 L28 14 L14 28 L0 14 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M14 8 L20 14 L14 20 L8 14 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#endpaper-lattice)"
          opacity="0.22"
        />
      </svg>
    </div>
  );
}
