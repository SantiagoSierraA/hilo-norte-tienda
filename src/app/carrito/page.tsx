import type { Metadata } from "next";
import { CartView } from "@/features/carrito/components/CartView";

export const metadata: Metadata = {
  title: "Carrito de compras",
  description: "Revisa los productos de tu carrito, ajusta cantidades y conoce el total antes de comprar.",
};

export default function CarritoPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-4xl font-semibold">Tu carrito</h1>
      <CartView />
    </div>
  );
}
