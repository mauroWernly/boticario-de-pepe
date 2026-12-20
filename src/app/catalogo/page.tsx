import type { Metadata } from "next";
import Link from "next/link";

import { CatalogGrid } from "@/app/catalogo/catalog-grid";
import { Endpaper } from "@/components/site/endpaper";
import { InkRule } from "@/components/site/ink-rule";

export const metadata: Metadata = {
  title: "El catálogo",
  description:
    "Diecisiete piezas de El Boticario de Pepe: pociones decorativas individuales y sets en preparación, con precios en pesos argentinos.",
};

export default function CatalogPage() {
  return (
    <>
      <main id="contenido" className="page-shell">
        <div className="wrap">
          <nav className="crumbs sc" aria-label="Migas de pan">
            <Link href="/">Inicio</Link>
            <span className="sep" aria-hidden="true">
              ◆
            </span>
            <span aria-current="page">Catálogo</span>
          </nav>

          <header className="page-head center">
            <span className="sc">El catálogo</span>
            <h1 className="page-title">
              Piezas del <em>gabinete</em>
            </h1>
            <InkRule className="center" />
            <p className="lede" style={{ marginTop: "22px" }}>
              Diecisiete creaciones entre pociones individuales y sets en
              preparación. Cada frasco se arma de a uno; los precios están en
              pesos argentinos.
            </p>
          </header>

          <CatalogGrid />
        </div>
      </main>
      <Endpaper />
    </>
  );
}
