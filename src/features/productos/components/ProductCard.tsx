import Image from "next/image";
import Link from "next/link";
import { formatearPrecio } from "@/lib/format";
import type { Producto } from "@/types";
import { StockBadge } from "./StockBadge";

/** Tarjeta reutilizable del catálogo y de la portada. */
export function ProductCard({ producto }: { producto: Producto }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-tinta/10 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[3/4] bg-salitre">
        <Image
          src={producto.imagen}
          alt={`${producto.nombre}, ${producto.categoria.toLowerCase()} color ${producto.color.toLowerCase()}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover ${producto.stock <= 0 ? "opacity-60 grayscale" : ""}`}
        />
        {producto.destacado && (
          <span className="absolute top-3 left-3 rounded-full bg-tinta px-2.5 py-1 text-xs font-semibold text-arena">
            Novedad
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium tracking-wide text-gris uppercase">{producto.categoria}</p>
        <h3 className="font-medium leading-snug">{producto.nombre}</h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="text-lg font-semibold">{formatearPrecio(producto.precio)}</p>
          <StockBadge stock={producto.stock} />
        </div>
        <Link
          href={`/productos/${producto.id}`}
          className="mt-2 rounded-full border border-tinta/20 px-4 py-2 text-center text-sm font-medium hover:bg-salitre"
        >
          Ver detalle<span className="sr-only"> de {producto.nombre}</span>
        </Link>
      </div>
    </article>
  );
}
