import type { StaticImageData } from "next/image";

import elixirBathblood from "@/components/media/products/set/elixir-bathblood.jpg";
import setOfMany from "@/components/media/products/set/set-of-many.jpg";
import beetleJuice from "@/components/media/products/single/beetleJuice.jpg";
import boneRejuvenation from "@/components/media/products/single/boneRejuvenation.jpg";
import deadlyNightshade from "@/components/media/products/single/DeadlyNightshade.jpg";
import dragonBreath from "@/components/media/products/single/DragonBreath.jpg";
import divineBeastBlood from "@/components/media/products/single/UnicornBlood.jpg";
import fenixAshes from "@/components/media/products/single/fenixAshes.jpeg";
import lovePotion from "@/components/media/products/single/lovePotion.jpg";
import moonDust from "@/components/media/products/single/moonDust.jpg";

export type ProductCategory = "single" | "set";
export type ProductSize = "pequeña" | "mediana" | "grande" | "set";

export interface Product {
  slug: string;
  name: string;
  collection: string | null;
  price: number;
  size: ProductSize;
  category: ProductCategory;
  description: string | null;
  image: StaticImageData | null;
  /** Color aproximado de la poción para el chip de edición. */
  accent: string;
  /** La foto existe pero su etiqueta aún dice "Moonlight Apothecary". */
  labelPending?: boolean;
  /** La descripción todavía no fue provista por la botica. */
  descriptionPending?: boolean;
  /** Ficha en preparación ("work in progress"). */
  workInProgress?: boolean;
}

export const products: Product[] = [
  {
    slug: "phoenix-ashes",
    name: "Phoenix Ashes",
    collection: "The Legendary Collection",
    price: 10000,
    size: "pequeña",
    category: "single",
    description:
      "Cenizas de una criatura que nunca termina de desaparecer. Una evocación del renacimiento, la transformación y los nuevos comienzos. Para quienes siempre encuentran una forma de volver a empezar.",
    image: fenixAshes,
    accent: "#d9c7a3",
    labelPending: true,
  },
  {
    slug: "moon-dust",
    name: "Moon Dust",
    collection: "The Celestial Collection",
    price: 15000,
    size: "mediana",
    category: "single",
    description:
      "Polvo lunar, reflejos plateados y secretos del firmamento. Una pequeña representación de aquello que siempre está fuera de nuestro alcance. Para los soñadores y observadores de estrellas.",
    image: moonDust,
    accent: "#9db6d8",
    labelPending: true,
  },
  {
    slug: "bone-rejuvenation",
    name: "Bone Rejuvenation",
    collection: "The Forbidden Collection",
    price: 15000,
    size: "mediana",
    category: "single",
    description:
      "Una fórmula de apariencia ancestral, rescatada de los registros imaginarios de una botica olvidada. Representa la renovación, la fortaleza y la permanencia de aquello que nos sostiene incluso cuando todo lo demás cambia. Para quienes creen en los nuevos comienzos, la resistencia y el poder de reconstruirse.",
    image: boneRejuvenation,
    accent: "#a3b58f",
    labelPending: true,
  },
  {
    slug: "beetle-juice",
    name: "Beetle Juice",
    collection: "The Legendary Collection",
    price: 15000,
    size: "mediana",
    category: "single",
    description:
      "Una preparación inspirada en los antiguos bestiarios y en las criaturas que habitan los rincones más secretos de la naturaleza. Su esencia evoca la transformación, la resistencia y la capacidad de encontrar belleza en lo extraño. Para quienes sienten fascinación por lo inusual y encuentran tesoros donde otros solo ven criaturas olvidadas.",
    image: beetleJuice,
    accent: "#b46a9e",
    labelPending: true,
  },
  {
    slug: "dragons-breath",
    name: "Dragon's Breath",
    collection: "The Mythical Collection",
    price: 20000,
    size: "grande",
    category: "single",
    description:
      "Una esencia imaginaria extraída de las profundidades de antiguas leyendas. Intensa, misteriosa y llena de carácter. Para quienes nunca han dejado de creer en los dragones.",
    image: dragonBreath,
    accent: "#bf6a52",
    labelPending: true,
  },
  {
    slug: "love-potion",
    name: "Love Potion",
    collection: "The Fever Dream Collection",
    price: 20000,
    size: "grande",
    category: "single",
    description:
      "Una delicada preparación inspirada en las antiguas leyendas sobre el deseo, la pasión y los vínculos que desafían toda explicación. Sus matices evocan la calidez de los afectos, la magia de los encuentros y la belleza de aquello que nos conmueve. Para quienes celebran el amor en todas sus formas y creen que los sentimientos más extraordinarios merecen ser atesorados.",
    image: lovePotion,
    accent: "#d98ba0",
    labelPending: true,
  },
  {
    slug: "deadly-nightshade",
    name: "Deadly Nightshade",
    collection: "The Forbidden Collection",
    price: 20000,
    size: "grande",
    category: "single",
    description:
      "Una fórmula inspirada en las plantas prohibidas y los antiguos jardines venenosos. Oscura, enigmática y silenciosamente peligrosa. Para quienes encuentran belleza en lo desconocido.",
    image: deadlyNightshade,
    accent: "#7c6a9e",
    labelPending: true,
  },
  {
    slug: "divine-beast-blood",
    name: "Divine Beast Blood",
    collection: "The Mythical Collection",
    price: 20000,
    size: "grande",
    category: "single",
    description: null,
    image: divineBeastBlood,
    accent: "#5f7fa8",
    labelPending: true,
    descriptionPending: true,
  },
  {
    slug: "elixir-bathblood",
    name: "Elixir Bathblood",
    collection: null,
    price: 35000,
    size: "set",
    category: "set",
    description: null,
    image: elixirBathblood,
    accent: "#8c9bb8",
    labelPending: true,
    descriptionPending: true,
    workInProgress: true,
  },
  {
    slug: "set-of-many",
    name: "Set of Many",
    collection: null,
    price: 35000,
    size: "set",
    category: "set",
    description: null,
    image: setOfMany,
    accent: "#b8927c",
    labelPending: true,
    descriptionPending: true,
    workInProgress: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** Pieza destacada del capítulo II de la home. */
export const featuredProduct = getProduct("dragons-breath") as Product;

/** Sets reales confirmados. */
export const homeSets: Product[] = products.filter(
  (product) => product.category === "set",
);

/**
 * Trío del capítulo II de la home: una poción de cada tamaño individual.
 * La mediana abre la grilla como placa alta; la chica y la grande la acompañan.
 */
export const homeShowcase: Product[] = [
  getProduct("dragons-breath"),
  getProduct("phoenix-ashes"),
  getProduct("moon-dust"),
].filter((product): product is Product => Boolean(product));

export const singles: Product[] = products.filter(
  (product) => product.category === "single",
);

/** Orden de las seis ediciones del capítulo IV (definido por la botica). */
const editionOrder = [
  "beetle-juice",
  "bone-rejuvenation",
  "dragons-breath",
  "love-potion",
  "moon-dust",
  "phoenix-ashes",
];

export const editions: Product[] = editionOrder
  .map((slug) => getProduct(slug))
  .filter((product): product is Product => Boolean(product));

export const CART_STORAGE_KEY = "botica-pepe-cart-v1";

export function productTypeLabel(product: Product): string {
  return product.category === "set"
    ? "Set de la botica"
    : "Poción individual";
}

export function productSizeLabel(product: Product): string {
  return product.category === "set" ? "Set" : product.size;
}
