"use client";

import type { ReactNode } from "react";

import { useCart } from "@/components/shop/cart-provider";

/** Botón que agrega una pieza al carrito y abre la hoja lateral. */
export function AddToCart({
  slug,
  name,
  className = "btn btn-primary btn-compact",
  children,
}: {
  slug: string;
  name: string;
  className?: string;
  children?: ReactNode;
}) {
  const { add } = useCart();
  return (
    <button
      type="button"
      className={className}
      aria-label={`Agregar ${name} al carrito`}
      onClick={() => add(slug, 1)}
    >
      {children ?? "Agregar"}
    </button>
  );
}
