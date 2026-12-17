/**
 * Regla ornamental con tres rombos (diamantes).
 * El trazo se dibuja cuando `InkObserver` agrega `.is-inked`.
 * server component: sin estado.
 */
export function InkRule({
  short = false,
  className = "",
}: {
  short?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`rule${short ? " short" : ""}${className ? ` ${className}` : ""}`}
      viewBox="0 0 400 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M194 6 H8" pathLength={1} />
      <path d="M206 6 H392" pathLength={1} />
      <path className="fill" d="M0 6 L4 2 L8 6 L4 10 Z" />
      <path className="fill" d="M392 6 L396 2 L400 6 L396 10 Z" />
      <path className="fill" d="M200 1 L205 6 L200 11 L195 6 Z" />
    </svg>
  );
}
