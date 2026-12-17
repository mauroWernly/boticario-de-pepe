import Link from "next/link";
import { ArrowDown } from "lucide-react";
import type { CSSProperties } from "react";

import { ProductCard } from "@/components/shop/product-card";
import { SectionHead } from "@/components/site/section-head";
import { featuredProduct, homeSets } from "@/lib/products";

/**
 * Capítulo II — El catálogo de la home: 1 placa alta (Dragon's Breath),
 * 2 placas simples (los sets reales, con placeholder de imagen) y 1 placa
 * ancha para pedidos a medida. Sin partículas.
 */
export function ProductPlates() {
  return (
    <section id="el-catalogo" className="ch" aria-labelledby="titulo-catalogo">
      <div className="wrap">
        <SectionHead
          chapter="Capítulo II — El catálogo"
          title={
            <>
              Piezas del <em>gabinete</em>
            </>
          }
          id="titulo-catalogo"
        />
        <div className="plates" data-plates>
          <ProductCard product={featuredProduct} index={0} tall priority />
          {homeSets.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={index + 1}
            />
          ))}
          <article
            className="plate wide wide-plate reveal-plate"
            style={{ "--i": 3 } as CSSProperties}
          >
            <div>
              <span className="sc cap">A medida</span>
              <h3>¿No encontrás tu poción?</h3>
              <p className="desc">
                También tomamos pedidos personalizados, inspirados en
                videojuegos, historias y de lo que sea. Contanos qué tenés en
                mente y lo pensamos juntos.
              </p>
            </div>
            <div className="plate-actions">
              <Link href="#el-gabinete" className="btn btn-ghost">
                Cómo encargar
                <ArrowDown aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link href="/catalogo" className="btn btn-ghost">
            Ver todas las piezas
          </Link>
        </div>
      </div>
    </section>
  );
}
