import Link from "next/link";

import { BrandMark } from "@/components/site/brand-mark";
import { InkRule } from "@/components/site/ink-rule";

const footerLinks: Array<[string, string]> = [
  ["Catálogo", "/catalogo"],
  ["La botica", "/#la-botica"],
  ["El gabinete", "/#el-gabinete"],
  ["El club", "/#el-club"],
  ["Carrito", "/carrito"],
];

export function Colophon() {
  return (
    <footer className="colophon">
      <div className="wrap">
        <InkRule className="center" />
        <Link
          href="/"
          className="brand"
          aria-label="El Boticario de Pepe — Inicio"
        >
          <BrandMark />
          <b>El Boticario de Pepe</b>
        </Link>
        <p className="note">
          Compuesto en Cormorant Garamond y EB Garamond. Hecho en tu navegador.
        </p>
        <p className="note note-pending">
          <span className="sc">Pendiente</span> · Textos legales, envíos y
          medios de pago.
        </p>
        <nav className="foot-links sc" aria-label="Enlaces del pie">
          {footerLinks.map(([label, href]) => (
            <Link key={href} href={href} className="ulink">
              {label}
            </Link>
          ))}
        </nav>
        <p className="year sc">MMXXVI</p>
      </div>
    </footer>
  );
}
