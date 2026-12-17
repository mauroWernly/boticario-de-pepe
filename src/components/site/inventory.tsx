"use client";

import { useState } from "react";

import { ProductCard } from "@/components/shop/product-card";
import { SectionHead } from "@/components/site/section-head";
import { products, type Product } from "@/lib/products";

type InventoryFilter = "all" | "pequena" | "mediana" | "grande" | "kit";

const FILTERS: Array<{ id: InventoryFilter; label: string }> = [
  { id: "all", label: "Todas" },
  { id: "pequena", label: "Chicas" },
  { id: "mediana", label: "Medianas" },
  { id: "grande", label: "Grandes" },
  { id: "kit", label: "Kits" },
];

function matchesFilter(product: Product, filter: InventoryFilter): boolean {
  if (filter === "all") return true;
  if (filter === "kit") return product.category === "set";
  const size = filter === "pequena" ? "pequeña" : filter;
  return product.category === "single" && product.size === size;
}

/**
 * Capítulo IV — El inventario: las nueve piezas de la botica agrupadas por
 * tamaño y formato (chicas, medianas, grandes y kits), con el mismo filtro
 * de pestañas que /catalogo. Las placas no usan reveal por clip-path: al
 * cambiar de pestaña se remontan y deben quedar visibles de inmediato.
 */
export function Inventory() {
  const [filter, setFilter] = useState<InventoryFilter>("all");
  const visible = products.filter((product) => matchesFilter(product, filter));

  return (
    <section
      id="el-inventario"
      className="ch"
      aria-labelledby="titulo-inventario"
    >
      <div className="wrap">
        <SectionHead
          chapter="Capítulo IV — El inventario"
          title={
            <>
              Todo lo que hay en el <em>estante</em>
            </>
          }
          id="titulo-inventario"
        />

        <div
          className="filter-bar"
          role="group"
          aria-label="Filtrar el inventario"
        >
          {FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              className="filter-btn"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <p className="filter-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "pieza" : "piezas"} en esta
          vista
        </p>

        <div className="plates catalog-grid">
          {visible.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={index}
              priority={index < 3}
            />
          ))}
          {visible.length === 0 ? (
            <p className="filter-empty">
              No hay piezas en esta categoría por ahora.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
