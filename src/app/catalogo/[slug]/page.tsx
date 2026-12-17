import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductMedia } from "@/components/shop/product-media";
import { InkRule } from "@/components/site/ink-rule";
import { formatARS } from "@/lib/format";
import { getProduct, products } from "@/lib/products";

type Params = { slug: string };

/**
 * Sólo existen las fichas del catálogo: se prerenderizan los 10 slugs y
 * cualquier otro llama a notFound(). Con `cacheComponents` no se puede usar
 * `dynamicParams = false`; el shell se streamea y Next responde 200 con
 * `noindex` en lugar de 404 (ver docs de notFound + cacheComponents).
 */
export function generateStaticParams(): Params[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Pieza no encontrada" };
  return {
    title: product.name,
    description:
      product.description ??
      `${product.name}, ${product.category === "set" ? "set" : "poción decorativa"} de El Boticario de Pepe.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collectionLabel = product.collection ?? "Set de la botica";
  const isSet = product.category === "set";

  return (
    <main id="contenido" className="page-shell">
      <div className="wrap">
        <nav className="crumbs sc" aria-label="Migas de pan">
          <Link href="/">Inicio</Link>
          <span className="sep" aria-hidden="true">
            ◆
          </span>
          <Link href="/catalogo">Catálogo</Link>
          <span className="sep" aria-hidden="true">
            ◆
          </span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-layout">
          <div className="plate product-gallery">
            <div
              className={`product-photo${product.image ? "" : " placeholder"}`}
            >
              <ProductMedia
                product={product}
                variant="detail"
                priority
                sizes="(max-width: 768px) 100vw, 520px"
              />
            </div>
          </div>

          <div className="product-info">
            <span className="sc product-collection">{collectionLabel}</span>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-price">{formatARS(product.price)}</p>

            {product.description ? (
              <p className="product-desc">{product.description}</p>
            ) : (
              <p className="product-desc desc-pending">
                La descripción de esta pieza está pendiente: la botica
                todavía no la escribió. Preferimos no inventarla.
              </p>
            )}

            <div className="product-actions">
              <AddToCart
                slug={product.slug}
                name={product.name}
                className="btn btn-primary"
              >
                Agregar al carrito
              </AddToCart>
              <Link href="/catalogo" className="btn btn-ghost">
                Volver al catálogo
              </Link>
            </div>

            {product.labelPending ? (
              <p className="pending-note">
                <span className="sc">Pendiente</span> La foto corresponde a una
                pieza original de la botica, pero la etiqueta de la imagen
                todavía dice «Moonlight Apothecary». El cambio a «El Boticario
                de Pepe» está pendiente; se prefiere mostrar la pieza real
                antes que un montaje.
              </p>
            ) : null}
            {!product.image ? (
              <p className="pending-note">
                <span className="sc">Pendiente</span> La fotografía de esta
                pieza todavía no está disponible; se muestra un placeholder.
              </p>
            ) : null}

            <InkRule className="center" />

            <div className="specs">
              <p className="specs-h sc">Ficha técnica</p>
              <dl>
                <div className="spec-row">
                  <dt>Colección</dt>
                  <dd>{collectionLabel}</dd>
                </div>
                <div className="spec-row">
                  <dt>Tipo</dt>
                  <dd>{isSet ? "Set de la botica" : "Poción individual"}</dd>
                </div>
                <div className="spec-row">
                  <dt>Tamaño</dt>
                  <dd>{isSet ? "Set" : product.size}</dd>
                </div>
                <div className="spec-row">
                  <dt>Materiales</dt>
                  <dd className="pending">Pendiente</dd>
                </div>
                <div className="spec-row">
                  <dt>Medidas</dt>
                  <dd className="pending">Pendiente</dd>
                </div>
                <div className="spec-row">
                  <dt>Stock</dt>
                  <dd className="pending">Pendiente</dd>
                </div>
                <div className="spec-row">
                  <dt>Estado</dt>
                  <dd>
                    {product.workInProgress ? (
                      <span className="sc">En preparación</span>
                    ) : (
                      <span className="sc">Disponible</span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            <p className="pending-note">
              <span className="sc">Pendiente</span> Envíos, medios de pago y
              condiciones de compra. Este sitio todavía no procesa pagos
              reales: el checkout es una demostración.
            </p>

            <div className="product-back">
              <Link href="/catalogo" className="ulink sc">
                <ArrowLeft
                  aria-hidden="true"
                  style={{
                    width: "15px",
                    height: "15px",
                    display: "inline",
                    verticalAlign: "-2px",
                    marginRight: "6px",
                  }}
                />
                Todas las piezas
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
