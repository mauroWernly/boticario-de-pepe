import type { Metadata } from "next";

import { CheckoutForm } from "@/app/checkout/checkout-form";
import { InkRule } from "@/components/site/ink-rule";

export const metadata: Metadata = {
  title: "Checkout de demostración",
  description:
    "Checkout de demostración de El Boticario de Pepe: no procesa pagos ni envíos reales.",
};

export default function CheckoutPage() {
  return (
    <main id="contenido" className="page-shell">
      <div className="wrap">
        <header className="page-head center">
          <span className="sc">Pedido</span>
          <h1 className="page-title">
            Cerrar el <em>pedido</em>
          </h1>
          <InkRule className="center" />
        </header>

        <p className="notice" style={{ marginLeft: "auto", marginRight: "auto" }}>
          <span className="sc">Demostración</span>
          Este checkout es una maqueta funcional: valida los datos y muestra la
          confirmación, pero no procesa pagos ni organiza envíos. Los medios de
          pago y las condiciones de envío están pendientes de definir.
        </p>

        <CheckoutForm />
      </div>
    </main>
  );
}
