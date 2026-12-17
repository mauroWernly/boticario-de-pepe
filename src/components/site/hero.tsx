import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";

import { HeroCabinet } from "@/components/site/hero-cabinet";
import { HeroDust } from "@/components/site/hero-dust";
import { InkRule } from "@/components/site/ink-rule";

const TITLE_WORDS: Array<{ text: string; em?: boolean }> = [
  { text: "Pociones" },
  { text: "que" },
  { text: "guardan" },
  { text: "la" },
  { text: "noche.", em: true },
];

/** Frontispicio de la tienda (server component + isla de partículas). */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroDust color="#D2B47A" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="sc eyebrow">
            <span className="dia" aria-hidden="true" />
            Un gabinete de pociones decorativas
          </p>
          <h1 id="hero-title">
            {TITLE_WORDS.map((word, index) => (
              <span key={word.text} className="wrap-word">
                <span
                  className="w"
                  style={{ "--i": index } as CSSProperties}
                >
                  {word.em ? <em>{word.text}</em> : word.text}
                </span>{" "}
              </span>
            ))}
          </h1>
          <InkRule short />
          <p className="lede">
            Creaciones para quienes aún creen en lo imposible. Pociones
            decorativas hechas a mano, entre la alquimia, la botánica y la
            magia.
          </p>
          <div className="actions">
            <Link href="/catalogo" className="btn btn-primary">
              Ver el catálogo
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="#la-botica" className="btn btn-ghost">
              Conocer la botica
              <ArrowDown aria-hidden="true" />
            </Link>
          </div>
          <p className="sc imprint">
            Elaboradas una a una <span aria-hidden="true">◆</span> Piezas
            decorativas <span aria-hidden="true">◆</span> Pedidos a medida
          </p>
        </div>

        <div className="arch-wrap">
          <HeroCabinet />
          <div
            className="arch-cap fade-in"
            style={{ "--d": "1.15s" } as CSSProperties}
          >
            <span className="sc">Lámina I · El gabinete</span>
            <p>Un estante, una vela y la promesa de lo imposible.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
