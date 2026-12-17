"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useCart } from "@/components/shop/cart-provider";
import { ProductMedia } from "@/components/shop/product-media";
import { QtyControl } from "@/components/shop/qty-control";
import { formatARS } from "@/lib/format";

export function CartView() {
  const { lines, count, subtotal, hydrated, setQty, remove } = useCart();

  if (!hydrated) {
    return <p className="cart-loading">Revisando la bolsa…</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="plate empty-state">
        <span className="sc">Bolsa vacía</span>
        <h2>Todavía no hay frascos acá</h2>
        <p>
          Recorré el catálogo y agregá la pieza que te llame la atención. Las
          pociones se arman de a una.
        </p>
        <Link href="/catalogo" className="btn btn-primary">
          Ver el catálogo
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <section className="plate cart-list" aria-label="Piezas seleccionadas">
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {lines.map((line) => (
            <li className="cart-row" key={line.slug}>
              <Link
                href={`/catalogo/${line.slug}`}
                className="thumb"
                tabIndex={-1}
                aria-hidden="true"
              >
                <ProductMedia
                  product={line.product}
                  variant="thumb"
                  sizes="64px"
                />
              </Link>
              <div className="cart-info">
                <span className="sc">
                  {line.product.collection ?? "Set de la botica"} ·{" "}
                  {formatARS(line.product.price)} c/u
                </span>
                <h3>
                  <Link
                    href={`/catalogo/${line.slug}`}
                    style={{ textDecoration: "none" }}
                  >
                    {line.product.name}
                  </Link>
                </h3>
                <button
                  type="button"
                  className="cart-remove"
                  onClick={() => remove(line.slug)}
                  aria-label={`Quitar ${line.product.name} del carrito`}
                >
                  Quitar
                </button>
              </div>
              <div className="cart-qty">
                <QtyControl
                  qty={line.qty}
                  name={line.product.name}
                  onChange={(qty) => setQty(line.slug, qty)}
                />
              </div>
              <span className="cart-line">{formatARS(line.lineTotal)}</span>
            </li>
          ))}
        </ul>
      </section>

      <aside className="plate cart-summary" aria-label="Resumen del pedido">
        <div className="ledger-h sc">
          <span>Resumen</span>
          <span>
            {count} {count === 1 ? "pieza" : "piezas"}
          </span>
        </div>
        <div className="cart-total">
          <span className="sc">Subtotal</span>
          <span className="price">{formatARS(subtotal)}</span>
        </div>
        <p className="cart-note">
          Precios en pesos argentinos. El envío y los medios de pago están
          pendientes de definir; el checkout actual es una demostración y no
          cobra nada.
        </p>
        <Link href="/checkout" className="btn btn-primary">
          Iniciar el pedido
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link href="/catalogo" className="btn btn-ghost">
          Seguir mirando
        </Link>
      </aside>
    </div>
  );
}
