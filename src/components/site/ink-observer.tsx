"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Isla client mínima: observa reglas, reveals, capitulares y contenedores de
 * placas (`[data-plates]`) y les agrega `.is-inked` cuando entran en viewport.
 * Con `prefers-reduced-motion` marca todo de inmediato (el CSS además muestra
 * los estados finales por su cuenta).
 */
export function InkObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const singles = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".rule, .reveal, .dropcap, [data-reveal]",
      ),
    );
    const plateGroups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-plates]"),
    );

    const markAll = () => {
      singles.forEach((el) => el.classList.add("is-inked"));
      plateGroups.forEach((group) => {
        group
          .querySelectorAll<HTMLElement>(":scope > .reveal-plate")
          .forEach((plate) => plate.classList.add("is-inked"));
      });
    };

    if (reduce || typeof IntersectionObserver === "undefined") {
      markAll();
      return;
    }

    const singleObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-inked");
          singleObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    const plateObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target
            .querySelectorAll<HTMLElement>(":scope > .reveal-plate")
            .forEach((plate) => plate.classList.add("is-inked"));
          plateObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    singles.forEach((el) => singleObserver.observe(el));
    plateGroups.forEach((group) => plateObserver.observe(group));

    return () => {
      singleObserver.disconnect();
      plateObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
