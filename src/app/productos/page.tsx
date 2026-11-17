import type { Metadata } from "next";
import { ProductGrid } from "@/features/productos/components/ProductGrid";
import { obtenerProductos } from "@/features/productos/services/productos";

export const metadata: Metadata = {
  title: "Catálogo de productos",
  description:
    "Explora todo el catálogo de Hilo Norte: poleras, camisas, jeans, chaquetas, vestidos, zapatillas y accesorios con precio y stock al día.",
};

// Server Component: la lista se obtiene de la API en el servidor (SSR) y se renderiza
// dinámicamente desde los datos, sin escribir productos a mano en el JSX.
export default async function CatalogoPage() {
  const productos = await obtenerProductos();

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-display text-4xl font-semibold">Catálogo</h1>
        <p className="mt-1 text-gris">{productos.length} productos disponibles en la tienda.</p>
      </header>
      <ProductGrid productos={productos} />
    </div>
  );
}
