import type { ReactNode } from "react";

import { InkRule } from "@/components/site/ink-rule";

/** Encabezado de capítulo: eyebrow en small caps, título y regla dibujada. */
export function SectionHead({
  chapter,
  title,
  id,
}: {
  chapter: string;
  title: ReactNode;
  id: string;
}) {
  return (
    <div className="ch-head">
      <span className="sc">{chapter}</span>
      <h2 id={id}>{title}</h2>
      <InkRule />
    </div>
  );
}
