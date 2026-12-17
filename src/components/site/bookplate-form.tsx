"use client";

import { Feather } from "lucide-react";
import { useId, useState, type CSSProperties, type FormEvent } from "react";

import { InkRule } from "@/components/site/ink-rule";
import { Seal } from "@/components/site/seal";
import { BrandMark } from "@/components/site/brand-mark";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldKey = "name" | "email";
type FieldErrors = Partial<Record<FieldKey, string>>;
type Status = { text: string; kind: "ok" | "err" | "" };

const IDLE_STATUS: Status = { text: "", kind: "" };

/**
 * Capítulo V — El club de la botica.
 * Bookplate con nombre en vivo y sello de lacre. Todo pasa en el cliente y en
 * esta sesión: no hay red, storage ni envío real (pendiente).
 */
export function BookplateForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>(IDLE_STATUS);
  const nameId = useId();
  const emailId = useId();

  const displayName = name.trim();

  function clearFeedback() {
    if (submitted) setSubmitted(false);
    if (status.text) setStatus(IDLE_STATUS);
  }

  function handleNameChange(value: string) {
    setName(value);
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
    clearFeedback();
  }

  function handleEmailChange(value: string) {
    setEmail(value);
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
    clearFeedback();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Escribí tu nombre para que quede en el ex libris.";
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Revisá el correo: parece incompleto.";
    }
    setErrors(next);

    if (next.name || next.email) {
      setSubmitted(false);
      setStatus({
        text: "Faltan datos para sellar tu lugar. Revisá los campos marcados.",
        kind: "err",
      });
      document.getElementById(next.name ? nameId : emailId)?.focus();
      return;
    }

    setSubmitted(true);
    setStatus({
      text: "Quedó anotado en esta sesión; el envío real está pendiente.",
      kind: "ok",
    });
  }

  return (
    <div className="bp-grid">
      <div className="bp-copy reveal">
        <span className="sc">Capítulo V — El club</span>
        <h2 id="titulo-club">
          El club de la <em>botica</em>
        </h2>
        <InkRule short />
        <p>
          Dejá tu nombre y tu correo para que la botica te recuerde cuando haya
          novedades. Por ahora es una demostración: no enviamos correos ni
          guardamos tus datos fuera de esta sesión.
        </p>

        <form className="bp-form" onSubmit={handleSubmit} noValidate>
          <div className={`field${errors.name ? " err" : ""}`}>
            <label htmlFor={nameId}>Tu nombre</label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="given-name"
              placeholder="Nombre y apellido"
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${nameId}-err` : undefined}
            />
            <p className="msg" id={`${nameId}-err`}>
              {errors.name ?? ""}
            </p>
          </div>

          <div className={`field${errors.email ? " err" : ""}`}>
            <label htmlFor={emailId}>Tu correo</label>
            <input
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="nombre@ejemplo.com"
              value={email}
              onChange={(event) => handleEmailChange(event.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${emailId}-err` : undefined}
            />
            <p className="msg" id={`${emailId}-err`}>
              {errors.email ?? ""}
            </p>
          </div>

          <button type="submit" className="btn btn-primary">
            Sellar mi lugar
            <Feather aria-hidden="true" />
          </button>

          <p
            className={`bp-status${status.kind ? ` ${status.kind}` : ""}`}
            role="status"
            aria-live="polite"
          >
            {status.text}
          </p>
        </form>
      </div>

      <div
        className="plate bookplate reveal"
        style={{ "--i": 1 } as CSSProperties}
      >
        <span className="sc">Ex Libris</span>
        <div className="bookplate-mark" aria-hidden="true">
          <BrandMark />
        </div>
        <span className="from">Este ejemplar pertenece a</span>
        <p className="bp-name">
          {displayName ? displayName : <span className="ph">Tu nombre</span>}
        </p>
        <InkRule short className="center" />
        <Seal active={submitted} />
      </div>
    </div>
  );
}
