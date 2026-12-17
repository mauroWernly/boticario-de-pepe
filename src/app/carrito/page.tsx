import type { Metadata } from "next";

import { CartView } from "@/app/carrito/cart-view";

export const metadata: Metadata = {
  title: "Tu carrito",
  description:
    "Revisá las piezas que elegiste en El Boticario de Pepe antes de iniciar el pedido.",
};

export default function CartPage() {
  return (
    <main id="contenido" className="page-shell">
      <div className="wrap">
        <header className="page-head">
          <span className="sc">Tu pedido</span>
          <h1 className="page-title">
            El <em>carrito</em>
          </h1>
          <p className="lede">
            Las piezas que separaste del gabinete. Podés ajustar cantidades o
            quitar lo que ya no quieras.
          </p>
        </header>
        <CartView />
      </div>
    </main>
  );
}
