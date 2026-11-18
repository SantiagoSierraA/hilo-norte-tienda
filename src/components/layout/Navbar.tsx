"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/features/carrito/CartContext";
import { Logo } from "./Logo";

const enlaces = [
  { href: "/", texto: "Inicio" },
  { href: "/productos", texto: "Catálogo" },
  { href: "/pedidos", texto: "Mis pedidos" },
  { href: "/admin/productos", texto: "Administración" },
];

export function Navbar() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const { cantidadTotal, cargado } = useCart();

  const esActivo = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const claseEnlace = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      esActivo(href) ? "bg-tinta text-arena" : "text-tinta hover:bg-salitre"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-tinta/10 bg-arena/95 backdrop-blur">
      <nav aria-label="Principal">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className={claseEnlace(enlace.href)}
                  aria-current={esActivo(enlace.href) ? "page" : undefined}
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/carrito"
              className="flex min-h-11 items-center gap-2 rounded-full border border-tinta/20 px-4 text-sm font-medium hover:bg-salitre"
              aria-current={pathname === "/carrito" ? "page" : undefined}
            >
              <ShoppingBag aria-hidden className="size-5" />
              <span>Carrito</span>
              {cargado && cantidadTotal > 0 && (
                <span className="flex min-w-6 items-center justify-center rounded-full bg-cobre px-1.5 text-xs font-semibold text-white">
                  {cantidadTotal}
                  <span className="sr-only"> productos</span>
                </span>
              )}
            </Link>

            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full hover:bg-salitre md:hidden"
              aria-expanded={abierto}
              aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setAbierto(!abierto)}
            >
              {abierto ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            </button>
          </div>
        </div>

        {abierto && (
          <ul className="flex flex-col gap-1 border-t border-tinta/10 px-4 py-3 md:hidden">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className={`block ${claseEnlace(enlace.href)}`}
                  aria-current={esActivo(enlace.href) ? "page" : undefined}
                  onClick={() => setAbierto(false)}
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
