import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/features/productos/components/AddToCart";
import { StockBadge } from "@/features/productos/components/StockBadge";
import { obtenerProducto } from "@/features/productos/services/productos";
import { formatearPrecio } from "@/lib/format";

// Metadatos dinámicos: el título y la descripción salen del producto (SEO por página).
export async function generateMetadata({ params }: PageProps<"/productos/[id]">): Promise<Metadata> {
  const { id } = await params;
  const producto = await obtenerProducto(id);
  if (!producto) return { title: "Producto no encontrado" };
  return {
    title: producto.nombre,
    description: `${producto.nombre} por ${formatearPrecio(producto.precio)}. ${producto.descripcion}`,
    openGraph: { title: producto.nombre, description: producto.descripcion, images: [producto.imagen] },
  };
}

// Ruta dinámica /productos/[id], renderizada en el servidor con datos frescos de la API.
export default async function ProductoPage({ params }: PageProps<"/productos/[id]">) {
  const { id } = await params;
  const producto = await obtenerProducto(id);
  if (!producto) notFound();

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Ruta de navegación" className="text-sm text-gris">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/productos" className="hover:underline">
              Catálogo
            </Link>
            <span aria-hidden> /</span>
          </li>
          <li>
            <Link href={`/productos?categoria=${encodeURIComponent(producto.categoria)}`} className="hover:underline">
              {producto.categoria}
            </Link>
            <span aria-hidden> /</span>
          </li>
          <li aria-current="page" className="text-tinta">
            {producto.nombre}
          </li>
        </ol>
      </nav>

      <article className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-salitre">
          <Image
            src={producto.imagen}
            alt={`${producto.nombre}, ${producto.categoria.toLowerCase()} color ${producto.color.toLowerCase()}`}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium tracking-wide text-gris uppercase">
              {producto.categoria} · {producto.marca}
            </p>
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">{producto.nombre}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-2xl font-semibold">{formatearPrecio(producto.precio)}</p>
              <StockBadge stock={producto.stock} />
            </div>
          </div>

          <p className="text-gris">{producto.descripcion}</p>

          <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-tinta/10 bg-white p-4 text-sm">
            <div>
              <dt className="text-gris">Color</dt>
              <dd className="font-medium">{producto.color}</dd>
            </div>
            <div>
              <dt className="text-gris">Stock</dt>
              <dd className="font-medium">{producto.stock} unidades</dd>
            </div>
            <div>
              <dt className="text-gris">Tallas disponibles</dt>
              <dd className="font-medium">{producto.tallas.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-gris">SKU</dt>
              <dd className="font-medium">{producto.sku}</dd>
            </div>
          </dl>

          <AddToCart producto={producto} />
        </div>
      </article>
    </div>
  );
}
