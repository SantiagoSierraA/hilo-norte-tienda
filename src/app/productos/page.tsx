import type { Metadata } from "next";
import { Catalog } from "@/features/productos/components/Catalog";
import { filtrosDesdeParams } from "@/features/productos/filtros";
import { obtenerCategorias, obtenerProductos } from "@/features/productos/services/productos";

export const metadata: Metadata = {
  title: "Catálogo de productos",
  description:
    "Explora todo el catálogo de Hilo Norte: poleras, camisas, jeans, chaquetas, vestidos, zapatillas y accesorios con precio y stock al día.",
};

export default async function CatalogoPage({ searchParams }: PageProps<"/productos">) {
  const [productos, categorias, params] = await Promise.all([
    obtenerProductos(),
    obtenerCategorias(),
    searchParams,
  ]);

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-display text-4xl font-semibold">Catálogo</h1>
        <p className="mt-1 text-gris">Busca, filtra y ordena entre los {productos.length} productos de la tienda.</p>
      </header>
      <Catalog
        key={typeof params.categoria === "string" ? params.categoria : ""}
        productos={productos}
        categorias={categorias}
        filtrosIniciales={filtrosDesdeParams(params)}
      />
    </div>
  );
}
