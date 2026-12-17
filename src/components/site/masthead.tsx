"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

import { useCart } from "@/components/shop/cart-provider";
import { BrandMark } from "@/components/site/brand-mark";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV_LINKS: Array<[string, string]> = [
  ["Catálogo", "/catalogo"],
  ["La botica", "/#la-botica"],
  ["El gabinete", "/#el-gabinete"],
  ["El club", "/#el-club"],
];

export function Masthead() {
  const pathname = usePathname();
  const { count, hydrated, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = progressRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <header className="mast">
      <div className="wrap mast-in">
        <Link
          href="/"
          className="brand"
          aria-label="El Boticario de Pepe — Inicio"
        >
          <BrandMark />
          <b>El Boticario de Pepe</b>
        </Link>

        <nav className="nav sc" aria-label="Secciones principales">
          {NAV_LINKS.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="mast-actions">
          <button
            type="button"
            className="roundel mast-cart"
            aria-label={
              hydrated && count > 0
                ? `Abrir el carrito (${count} ${count === 1 ? "pieza" : "piezas"})`
                : "Abrir el carrito"
            }
            onClick={openCart}
          >
            <ShoppingBag aria-hidden="true" />
            {hydrated && count > 0 ? (
              <span className="cart-count" aria-hidden="true">
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            className="roundel menu-btn"
            aria-label="Abrir el índice"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mast-rule" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" showCloseButton={false} className="nav-sheet">
          <SheetClose
            render={
              <button
                type="button"
                className="roundel nav-sheet-close"
                aria-label="Cerrar el índice"
              />
            }
          >
            <X aria-hidden="true" />
          </SheetClose>
          <div className="nav-sheet-head">
            <span className="sc">El Boticario de Pepe</span>
            <SheetTitle className="nav-sheet-title">Índice</SheetTitle>
            <SheetDescription className="sr-only">
              Enlaces a las secciones de la tienda.
            </SheetDescription>
          </div>
          <nav className="nav-sheet-list" aria-label="Índice de la tienda">
            {NAV_LINKS.map(([label, href], i) => (
              <SheetClose
                key={label}
                render={<Link href={href} onClick={() => setMenuOpen(false)} />}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {label}
              </SheetClose>
            ))}
          </nav>
          <div className="nav-sheet-foot">
            <SheetClose
              render={
                <Link
                  href="/catalogo"
                  className="btn btn-primary"
                  onClick={() => setMenuOpen(false)}
                />
              }
            >
              Ver el catálogo
            </SheetClose>
            <SheetClose
              render={
                <Link
                  href="/carrito"
                  className="btn btn-ghost"
                  onClick={() => setMenuOpen(false)}
                />
              }
            >
              Ver el carrito
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
