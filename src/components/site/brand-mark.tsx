import Image from "next/image";

import sigil from "@/components/media/seere-sigil-dark.svg";

/**
 * Emblema de la botica: el sigilo de Seere en su variante clara
 * (`seere-sigil-dark.svg`, oro sobre transparente) para fondos oscuros.
 * El propio sigilo ya trae sus aros, así que no lleva marco CSS extra.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={`brand-mark${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <Image
        src={sigil}
        alt=""
        width={76}
        height={76}
        unoptimized
        className="brand-emblem"
      />
    </span>
  );
}
