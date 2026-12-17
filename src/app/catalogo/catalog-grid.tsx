"use client";

import { useState } from "react";

import { ProductCard } from "@/components/shop/product-card";
import { products, type ProductCategory } from "@/lib/products";

type Filter = "all" | ProductCategory;

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "Todas" },
  { id: "single", label: "Individuales" },
  { id: "set", label: "Sets" },
];

/**
 * Grilla del catálogo con filtro local. Las placas no usan el reveal por
 * clip-path: al filtrar se remontan y deben quedar visibles de inmediato.
 */
export function CatalogGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = products.filter(
    (product) => filter === "all" || product.category === filter,
  );

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filtrar piezas">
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
        {visible.length}{" "}
        {visible.length === 1 ? "pieza" : "piezas"} en esta vista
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
    </>
  );
}
