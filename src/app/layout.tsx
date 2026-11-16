import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Tipografía de títulos: serif con carácter para la identidad de la tienda.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

// Metadatos base: cada página define su título y se completa con la plantilla.
export const metadata: Metadata = {
  title: {
    default: "Hilo Norte | Ropa y accesorios en Antofagasta",
    template: "%s | Hilo Norte",
  },
  description:
    "Tienda online de ropa y accesorios: poleras, jeans, chaquetas, zapatillas y más. Revisa tallas, stock y precios, y compra en línea.",
  keywords: ["ropa", "tienda online", "accesorios", "Antofagasta", "Hilo Norte"],
  openGraph: {
    title: "Hilo Norte | Ropa y accesorios",
    description: "Explora el catálogo de Hilo Norte y arma tu compra en línea.",
    type: "website",
    locale: "es_CL",
    siteName: "Hilo Norte",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-tinta focus:px-4 focus:py-2 focus:text-arena"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
