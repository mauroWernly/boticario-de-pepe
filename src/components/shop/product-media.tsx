import Image from "next/image";

import type { Product } from "@/lib/products";

/** Motivo de botella de la casa (trazado propio) para chips y placeholders. */
export function BottleGlyph({
  className = "",
  width = 56,
  height = 78,
}: {
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 56 78"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="21"
        y="4"
        width="14"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <rect
        x="23"
        y="13"
        width="10"
        height="7"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M23 20 C23 27 12 31 12 42 V66 C12 71 15 74 20 74 H36 C41 74 44 71 44 66 V42 C44 31 33 27 33 20 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M12 50 C18 47 38 47 44 50"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      <rect
        x="19"
        y="54"
        width="18"
        height="13"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M28 57 L31 60.5 L28 64 L25 60.5 Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M15 28 H41"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

/**
 * Ventana en arco con la foto real de la pieza o un placeholder explícito.
 * `variant="card"` ocupa toda la placa; `variant="detail"` es la galería de la ficha.
 */
export function ProductMedia({
  product,
  sizes,
  priority = false,
  variant = "card",
}: {
  product: Product;
  sizes: string;
  priority?: boolean;
  variant?: "card" | "detail" | "thumb";
}) {
  if (!product.image) {
    return (
      <div
        className={
          variant === "card"
            ? "placeholder-window"
            : "placeholder-window placeholder-detail"
        }
      >
        <BottleGlyph
          width={variant === "detail" ? 84 : 64}
          height={variant === "detail" ? 117 : 89}
        />
        <span className="sc placeholder-cap">
          Imagen pendiente
          <span className="sr-only">
            {" "}
            para {product.name}; se muestra un placeholder
          </span>
        </span>
        {variant === "detail" ? (
          <p className="placeholder-note">
            La foto de esta pieza todavía no fue tomada. El frasco se arma a
            mano; la imagen es un placeholder.
          </p>
        ) : null}
      </div>
    );
  }

  if (variant === "thumb") {
    // Miniatura cuadrada para carrito usando un recorte de la misma foto.
    return (
      <div className="thumb">
        <Image
          src={product.image}
          alt=""
          width={80}
          height={100}
          sizes="80px"
        />
      </div>
    );
  }

  return (
    <Image
      src={product.image}
      alt={`Frasco de ${product.name}, poción decorativa de El Boticario de Pepe`}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className="object-cover"
    />
  );
}
