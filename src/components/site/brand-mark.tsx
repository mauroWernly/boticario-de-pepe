import Image from "next/image";

import emblem from "@/components/media/70-seere-sigilo-ars-goetia.svg.webp";

/**
 * Emblema de la botica dentro de un roundel con doble aro.
 * El original es un webp negro sobre blanco: se invierte y tiñe con CSS
 * (`mix-blend-mode: screen`) sin tocar el archivo.
 */
export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Image
        src={emblem}
        alt=""
        width={32}
        height={32}
        className="brand-emblem"
      />
    </span>
  );
}
