"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  useId,
  useState,
  type FormEvent,
} from "react";

import { useCart } from "@/components/shop/cart-provider";
import { Seal } from "@/components/site/seal";
import { formatARS } from "@/lib/format";

type FieldKey = "name" | "email" | "address" | "phone";
type Errors = Partial<Record<FieldKey, string>>;

interface OrderSnapshot {
  lines: Array<{ slug: string; name: string; qty: number; lineTotal: number }>;
  total: number;
  buyer: Record<FieldKey, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<FieldKey, string>): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Escribí el nombre de quien recibe el pedido.";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Revisá el correo: parece incompleto.";
  }
  if (values.address.trim().length < 6) {
    errors.address = "Indicá calle, número y localidad.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 6) {
    errors.phone = "Dejá un teléfono de contacto con código de área.";
  }
  return errors;
}

export function CheckoutForm() {
  const { lines, subtotal, hydrated, clear } = useCart();
  const [values, setValues] = useState<Record<FieldKey, string>>({
    name: "",
    email: "",
    address: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [errorSummary, setErrorSummary] = useState("");
  const [snapshot, setSnapshot] = useState<OrderSnapshot | null>(null);
  const ids: Record<FieldKey, string> = {
    name: useId(),
    email: useId(),
    address: useId(),
    phone: useId(),
  };

  function setField(key: FieldKey, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (errorSummary) setErrorSummary("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstError = (Object.keys(nextErrors) as FieldKey[]).find(
      (key) => nextErrors[key],
    );
    if (firstError) {
      setErrorSummary(
        "Faltan datos para confirmar el pedido. Revisá los campos marcados.",
      );
      document.getElementById(ids[firstError])?.focus();
      return;
    }
    setErrorSummary("");
    setSnapshot({
      lines: lines.map((line) => ({
        slug: line.slug,
        name: line.product.name,
        qty: line.qty,
        lineTotal: line.lineTotal,
      })),
      total: subtotal,
      buyer: { ...values },
    });
    clear();
  }

  if (snapshot) {
    return (
      <section
        className="plate confirm-plate"
        aria-labelledby="confirm-title"
      >
        <span className="sc product-collection">Pedido de demostración</span>
        <h2 id="confirm-title">Quedó anotado en esta sesión</h2>
        <p>
          Gracias, {snapshot.buyer.name.trim()}. Tu pedido de demostración se
          registró sólo en este navegador. No se envió ningún correo, no se
          reservó stock y no se cobró nada.
        </p>

        <div className="specs" style={{ marginTop: "28px" }}>
          <p className="specs-h sc">Detalle</p>
          <dl>
            {snapshot.lines.map((line) => (
              <div className="spec-row" key={line.slug}>
                <dt>
                  {line.name} × {line.qty}
                </dt>
                <dd>{formatARS(line.lineTotal)}</dd>
              </div>
            ))}
            <div className="spec-row">
              <dt>Total</dt>
              <dd>{formatARS(snapshot.total)}</dd>
            </div>
          </dl>
        </div>

        <div className="confirm-lines specs">
          <p className="specs-h sc">Datos de contacto</p>
          <dl>
            <div className="spec-row">
              <dt>Nombre</dt>
              <dd>{snapshot.buyer.name.trim()}</dd>
            </div>
            <div className="spec-row">
              <dt>Correo</dt>
              <dd>{snapshot.buyer.email.trim()}</dd>
            </div>
            <div className="spec-row">
              <dt>Dirección</dt>
              <dd>{snapshot.buyer.address.trim()}</dd>
            </div>
            <div className="spec-row">
              <dt>Teléfono</dt>
              <dd>{snapshot.buyer.phone.trim()}</dd>
            </div>
          </dl>
        </div>

        <p className="pending-note">
          <span className="sc">Pendiente</span> Medios de pago, costos de envío
          y confirmación real del pedido. El carrito quedó vacío para esta
          demostración.
        </p>

        <Link href="/catalogo" className="btn btn-primary">
          Volver al catálogo
          <ArrowRight aria-hidden="true" />
        </Link>

        <Seal active />
      </section>
    );
  }

  if (!hydrated) {
    return <p className="cart-loading">Revisando la bolsa…</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="plate empty-state">
        <span className="sc">Bolsa vacía</span>
        <h2>No hay piezas para pedir</h2>
        <p>
          Agregá alguna poción del catálogo y volvé a esta página para probar
          el checkout de demostración.
        </p>
        <Link href="/catalogo" className="btn btn-primary">
          Ver el catálogo
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const fields: Array<{
    key: FieldKey;
    label: string;
    type: string;
    autoComplete: string;
    placeholder: string;
    inputMode?: "email" | "tel";
    multiline?: boolean;
  }> = [
    {
      key: "name",
      label: "Nombre y apellido",
      type: "text",
      autoComplete: "name",
      placeholder: "Quién recibe el pedido",
    },
    {
      key: "email",
      label: "Correo electrónico",
      type: "email",
      autoComplete: "email",
      placeholder: "nombre@ejemplo.com",
      inputMode: "email",
    },
    {
      key: "address",
      label: "Dirección de entrega",
      type: "text",
      autoComplete: "street-address",
      placeholder: "Calle, número, localidad",
    },
    {
      key: "phone",
      label: "Teléfono",
      type: "tel",
      autoComplete: "tel",
      placeholder: "Código de área y número",
      inputMode: "tel",
    },
  ];

  return (
    <div className="checkout-grid">
      <form
        className="plate checkout-plate checkout-form"
        onSubmit={handleSubmit}
        noValidate
        aria-label="Datos del pedido"
      >
        <span className="sc block">Datos de contacto</span>
        <h2>¿A nombre de quién?</h2>
        <p className="notice-inline" style={{ marginTop: "8px" }}>
          No guardamos estos datos: se usan sólo para mostrar la confirmación
          en pantalla.
        </p>

        {fields.map((field) => (
          <div
            className={`field${errors[field.key] ? " err" : ""}`}
            key={field.key}
          >
            <label htmlFor={ids[field.key]}>{field.label}</label>
            <input
              id={ids[field.key]}
              name={field.key}
              type={field.type}
              autoComplete={field.autoComplete}
              inputMode={field.inputMode}
              placeholder={field.placeholder}
              value={values[field.key]}
              onChange={(event) => setField(field.key, event.target.value)}
              aria-invalid={errors[field.key] ? true : undefined}
              aria-describedby={
                errors[field.key] ? `${ids[field.key]}-err` : undefined
              }
            />
            <p className="msg" id={`${ids[field.key]}-err`}>
              {errors[field.key] ?? ""}
            </p>
          </div>
        ))}

        <p
          className="bp-status err"
          role="alert"
          aria-live="assertive"
          style={{ minHeight: "22px" }}
        >
          {errorSummary}
        </p>

        <button type="submit" className="btn btn-primary checkout-submit">
          Confirmar pedido de demostración
        </button>
        <p className="notice-inline">
          <span className="sc">Demostración</span> No se procesa pago ni envío.
          Al confirmar se vacía el carrito y se muestra un resumen en esta
          sesión.
        </p>
      </form>

      <aside className="plate checkout-plate" aria-label="Resumen del pedido">
        <span className="sc block">Tu pedido</span>
        <h2>Resumen</h2>
        <div className="checkout-summary" style={{ marginTop: "20px" }}>
          {lines.map((line) => (
            <div className="checkout-summary-item" key={line.slug}>
              <span>
                <span className="name">{line.product.name}</span>
                <span className="meta">
                  {line.qty} × {formatARS(line.product.price)}
                </span>
              </span>
              <span className="line">{formatARS(line.lineTotal)}</span>
            </div>
          ))}
          <div className="checkout-total">
            <span className="sc">Total</span>
            <span className="price">{formatARS(subtotal)}</span>
          </div>
        </div>
        <p className="notice-inline">
          Envío: <span className="sc">Pendiente</span> · Precios en pesos
          argentinos.
        </p>
        <Link
          href="/carrito"
          className="ulink sc"
          style={{ display: "inline-block", marginTop: "18px" }}
        >
          Volver al carrito
        </Link>
      </aside>
    </div>
  );
}
