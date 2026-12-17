import Link from "next/link";

import { InkRule } from "@/components/site/ink-rule";

export default function NotFound() {
  return (
    <main id="contenido" className="wrap not-found">
      <span className="sc">Página no encontrada</span>
      <h1>
        Esta página no está en el <em>gabinete</em>
      </h1>
      <InkRule className="center" />
      <p>
        Puede que el enlace haya cambiado o que la pieza todavía no tenga
        ficha. El catálogo sigue ahí.
      </p>
      <Link href="/catalogo" className="btn btn-primary">
        Ver el catálogo
      </Link>
    </main>
  );
}
