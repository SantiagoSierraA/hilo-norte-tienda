import type { Metadata } from "next";
import Link from "next/link";
import { ProductForm } from "@/features/admin/components/ProductForm";
import { tallasDisponibles } from "@/features/productos/filtros";
import { obtenerCategorias, obtenerProductos } from "@/features/productos/services/productos";

export const metadata: Metadata = { title: "Nuevo producto", robots: { index: false } };

export default async function NuevoProductoPage() {
  const [categorias, productos] = await Promise.all([obtenerCategorias(), obtenerProductos()]);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/admin/productos" className="text-sm text-gris hover:underline">
        ← Volver a la administración
      </Link>
      <h1 className="font-display text-4xl font-semibold">Nuevo producto</h1>
      <ProductForm categorias={categorias} tallas={tallasDisponibles(productos)} />
    </div>
  );
}
