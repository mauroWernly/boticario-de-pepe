import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";

import "./globals.css";

import { CartProvider } from "@/components/shop/cart-provider";
import { CartSheet } from "@/components/shop/cart-sheet";
import { Colophon } from "@/components/site/colophon";
import { InkObserver } from "@/components/site/ink-observer";
import { Masthead } from "@/components/site/masthead";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "El Boticario de Pepe — Pociones decorativas",
    template: "%s — El Boticario de Pepe",
  },
  description:
    "Creaciones para quienes aún creen en lo imposible. Pociones decorativas hechas a mano, inspiradas en antiguas farmacias, laboratorios olvidados y gabinetes de curiosidades.",
  applicationName: "El Boticario de Pepe",
  keywords: [
    "pociones decorativas",
    "El Boticario de Pepe",
    "botica",
    "regalos",
    "pociones",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <CartProvider>
          <a className="skip-link sc" href="#contenido">
            Saltar al contenido
          </a>
          <Masthead />
          <InkObserver />
          {children}
          <Colophon />
          <CartSheet />
        </CartProvider>
      </body>
    </html>
  );
}
