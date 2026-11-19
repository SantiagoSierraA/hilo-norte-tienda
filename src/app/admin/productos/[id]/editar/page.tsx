import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/features/admin/components/ProductForm";
import { tallasDisponibles } from "@/features/productos/filtros";
import { obtenerCategorias, obtenerProducto, obtenerProductos } from "@/features/productos/services/productos";

export const metadata: Metadata = { title: "Editar producto", robots: { index: false } };

export default async function EditarProductoPage({ params }: PageProps<"/admin/productos/[id]/editar">) {
  const { id } = await params;
  const [producto, categorias, productos] = await Promise.all([
    obtenerProducto(id),
    obtenerCategorias(),
    obtenerProductos(),
  ]);
  if (!producto) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/productos" className="text-sm text-gris hover:underline">
        ← Volver a la administración
      </Link>
      <h1 className="font-display text-4xl font-semibold">Editar producto</h1>
      <p className="-mt-4 text-gris">
        {producto.nombre} · {producto.sku}
      </p>
      <ProductForm categorias={categorias} tallas={tallasDisponibles(productos)} producto={producto} />
    </div>
  );
}
