import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { BottleGlyph } from "@/components/shop/product-media";
import { SectionHead } from "@/components/site/section-head";
import { formatARS } from "@/lib/format";
import { editions } from "@/lib/products";

/**
 * Capítulo IV — Las ediciones: las seis pociones individuales, cada una como
 * lámina enlazada a su ficha. El chip lleva el color aproximado de la poción
 * y el motivo de botella (no un icono genérico).
 */
export function Editions() {
  return (
    <section id="las-ediciones" className="ch" aria-labelledby="titulo-ediciones">
      <div className="wrap">
        <SectionHead
          chapter="Capítulo IV — Las ediciones"
          title={
            <>
              Seis pociones, seis <em>ediciones</em>
            </>
          }
          id="titulo-ediciones"
        />
        <div className="editions-grid" data-plates>
          {editions.map((product, index) => (
            <Link
              key={product.slug}
              href={`/catalogo/${product.slug}`}
              className="plate ed reveal-plate"
              style={
                { "--i": index, "--tint": product.accent } as CSSProperties
              }
            >
              <div className="chip" aria-hidden="true">
                <BottleGlyph
                  className="bottle-glyph"
                  width={42}
                  height={58}
                />
                <span className="dots">
                  <span style={{ background: product.accent }} />
                  <span style={{ background: "var(--gilt)" }} />
                  <span style={{ background: "var(--surface)" }} />
                </span>
              </div>
              <span className="sc cap">{product.collection}</span>
              <h3>{product.name}</h3>
              <div className="ed-meta">
                <span className="sc">{product.size}</span>
                <span className="price price-sm">
                  {formatARS(product.price)}
                </span>
              </div>
              <span className="sc now">
                Ver la ficha
                <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="editions-note">
          Seis piezas individuales, cada una con su propia fórmula imaginaria.
          La lista completa —individuales y sets— vive en el catálogo.
        </p>
      </div>
    </section>
  );
}
