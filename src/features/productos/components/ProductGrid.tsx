import type { Producto } from "@/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ productos }: { productos: Producto[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {productos.map((producto) => (
        <li key={producto.id}>
          <ProductCard producto={producto} />
        </li>
      ))}
    </ul>
  );
}
