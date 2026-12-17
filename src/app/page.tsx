import { BookplateForm } from "@/components/site/bookplate-form";
import { Inventory } from "@/components/site/inventory";
import { Endpaper } from "@/components/site/endpaper";
import { Hero } from "@/components/site/hero";
import { Ledger } from "@/components/site/ledger";
import { Manifesto } from "@/components/site/manifesto";
import { ProductPlates } from "@/components/site/product-plates";

export default function HomePage() {
  return (
    <>
      <main id="contenido">
        <Hero />
        <Endpaper />
        <Manifesto />
        <ProductPlates />
        <Ledger />
        <Inventory />
        <section
          id="el-club"
          className="ch"
          aria-labelledby="titulo-club"
        >
          <div className="wrap">
            <BookplateForm />
          </div>
        </section>
        <Endpaper />
      </main>
    </>
  );
}
