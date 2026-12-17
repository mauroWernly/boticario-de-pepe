"use client";

import { X } from "lucide-react";
import Link from "next/link";

import { useCart } from "@/components/shop/cart-provider";
import { ProductMedia } from "@/components/shop/product-media";
import { QtyControl } from "@/components/shop/qty-control";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatARS } from "@/lib/format";

/** Hoja lateral del carrito (se abre al agregar o desde el masthead). */
export function CartSheet() {
  const { isOpen, closeCart, lines, count, subtotal, hydrated, setQty, remove } =
    useCart();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" showCloseButton={false} className="cart-sheet">
        <div className="cart-sheet-head">
          <div>
            <span className="sc">Tu pedido</span>
            <SheetTitle className="cart-sheet-title">El carrito</SheetTitle>
            <SheetDescription className="sr-only">
              Piezas seleccionadas de El Boticario de Pepe. Los importes están
              en pesos argentinos.
            </SheetDescription>
          </div>
          <SheetClose
            render={
              <button
                type="button"
                className="roundel"
                aria-label="Cerrar el carrito"
              />
            }
          >
            <X aria-hidden="true" />
          </SheetClose>
        </div>

        <div className="cart-sheet-body">
          {!hydrated ? (
            <p className="cart-loading">Revisando la bolsa…</p>
          ) : lines.length === 0 ? (
            <div className="cart-sheet-empty">
              <p>
                La bolsa está vacía. Todavía no hay frascos esperando su
                etiqueta.
              </p>
              <SheetClose
                render={
                  <Link
                    href="/catalogo"
                    className="btn btn-ghost btn-compact"
                    onClick={closeCart}
                  />
                }
              >
                Ver el catálogo
              </SheetClose>
            </div>
          ) : (
            <ul className="cart-sheet-list" aria-label="Piezas en el carrito">
              {lines.map((line) => (
                <li className="cart-sheet-item" key={line.slug}>
                  <ProductMedia
                    product={line.product}
                    sizes="64px"
                    variant="thumb"
                  />
                  <div>
                    <h3>
                      <a
                        href={`/catalogo/${line.slug}`}
                        onClick={closeCart}
                      >
                        {line.product.name}
                      </a>
                    </h3>
                    <span className="sc">
                      {line.product.collection ?? "Set de la botica"} ·{" "}
                      {formatARS(line.product.price)} c/u
                    </span>
                    <div className="cart-sheet-item-foot">
                      <QtyControl
                        qty={line.qty}
                        name={line.product.name}
                        compact
                        onChange={(qty) => setQty(line.slug, qty)}
                      />
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => remove(line.slug)}
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                  <span className="cart-line">{formatARS(line.lineTotal)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hydrated && lines.length > 0 ? (
          <div className="cart-sheet-foot">
            <div className="cart-total">
              <span className="sc">
                Subtotal · {count} {count === 1 ? "pieza" : "piezas"}
              </span>
              <span className="price">{formatARS(subtotal)}</span>
            </div>
            <SheetClose
              render={
                <a href="/checkout" className="btn btn-primary" />
              }
            >
              Iniciar el pedido
            </SheetClose>
            <SheetClose
              render={<a href="/carrito" className="btn btn-ghost" />}
            >
              Ver el carrito completo
            </SheetClose>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
