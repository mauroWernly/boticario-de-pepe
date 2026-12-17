"use client";

/** Control de cantidad accesible con botones − y +. */
export function QtyControl({
  qty,
  name,
  onChange,
  compact = false,
  min = 1,
}: {
  qty: number;
  name: string;
  onChange: (qty: number) => void;
  compact?: boolean;
  min?: number;
}) {
  return (
    <div className={`qty${compact ? " qty-sm" : ""}`}>
      <button
        type="button"
        aria-label={`Restar una unidad de ${name}`}
        disabled={qty <= min}
        onClick={() => onChange(qty - 1)}
      >
        −
      </button>
      <output aria-live="polite" aria-label={`Cantidad de ${name}`}>
        {qty}
      </output>
      <button
        type="button"
        aria-label={`Sumar una unidad de ${name}`}
        disabled={qty >= 20}
        onClick={() => onChange(qty + 1)}
      >
        +
      </button>
    </div>
  );
}
