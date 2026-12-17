/**
 * Sello de lacre propio (SVG): cera en `--seal`, aro y letra en `--on-seal`.
 * Aparece con `.on` (transición de opacidad, escala y rotación).
 */
export function Seal({
  active = false,
  initial = "P",
  className = "",
}: {
  active?: boolean;
  initial?: string;
  className?: string;
}) {
  return (
    <svg
      className={`seal${active ? " on" : ""}${className ? ` ${className}` : ""}`}
      viewBox="0 0 92 92"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="wax"
        d="M46 5 C 55 5 59 10 66 12 C 73 14 79 18 81 25 C 83 32 87 37 86 46 C 85 55 80 59 78 66 C 76 73 71 79 64 81 C 57 83 52 87 45 87 C 38 87 34 83 27 81 C 20 79 15 73 13 66 C 11 59 6 55 6 46 C 6 37 10 32 12 25 C 14 18 20 14 27 12 C 34 10 37 5 46 5 Z"
      />
      <circle className="ring" cx="46" cy="46" r="30" />
      <circle className="ring" cx="46" cy="46" r="25" />
      <text x="46" y="57" textAnchor="middle">
        {initial}
      </text>
      <path className="spark" d="M46 20 l2.5 3.5 -2.5 3.5 -2.5 -3.5 z" />
      <path className="spark" d="M46 65 l2.5 3.5 -2.5 3.5 -2.5 -3.5 z" />
    </svg>
  );
}
