import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductMedia } from "@/components/shop/product-media";
import { formatARS } from "@/lib/format";
import type { Product } from "@/lib/products";

/**
 * Placa de producto (marco doble con rombos). Server-safe: el botón de
 * agregar es la única isla client. `animated` agrega la entrada por clip-path
 * que `InkObserver` dispara cuando el grupo `[data-plates]` entra en viewport.
 */
export function ProductCard({
  product,
  index = 0,
  tall = false,
  priority = false,
  animated = false,
}: {
  product: Product;
  index?: number;
  tall?: boolean;
  priority?: boolean;
  animated?: boolean;
}) {
  const collectionLabel = product.collection ?? "Set de la botica";

  return (
    <article
      className={`plate product-plate${tall ? " tall" : ""}${
        animated ? " reveal-plate" : ""
      }`}
      style={{ "--i": index } as CSSProperties}
    >
      <Link
        href={`/catalogo/${product.slug}`}
        className="product-media product-media-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductMedia
          product={product}
          priority={priority}
          sizes={
            tall
              ? "(max-width: 768px) 100vw, 360px"
              : "(max-width: 768px) 100vw, 360px"
          }
        />
      </Link>

      <span className="sc cap">{collectionLabel}</span>
      <h3 className="plate-title">
        <Link href={`/catalogo/${product.slug}`}>{product.name}</Link>
      </h3>

      {product.description ? (
        <p
          className={`desc${tall ? "" : " clamp-4"}`}
          title={product.description}
        >
          {product.description}
        </p>
      ) : (
        <p className="desc desc-pending">
          Descripción pendiente: la botica todavía no la escribió.
        </p>
      )}

      <div className="plate-buy">
        <span className="price">{formatARS(product.price)}</span>
        <span className="plate-meta sc">
          {product.category === "set" ? "Set" : `Poción ${product.size}`}
          {product.workInProgress ? " · En preparación" : ""}
        </span>
      </div>

      <div className="plate-actions">
        <AddToCart slug={product.slug} name={product.name} />
        <Link
          href={`/catalogo/${product.slug}`}
          className="btn btn-ghost btn-compact"
          aria-label={`Ver la ficha de ${product.name}`}
        >
          Ver ficha
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
