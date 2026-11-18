"use client";

import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QuantityInput } from "@/components/ui/QuantityInput";
import { formatearPrecio } from "@/lib/format";
import { useCart, type ItemCarrito } from "../CartContext";

export function CartItem({ item }: { item: ItemCarrito }) {
  const { cambiarCantidad, eliminar, cantidadDeProducto } = useCart();
  const maximo = item.stock - (cantidadDeProducto(item.productoId) - item.cantidad);

  return (
    <li className="flex gap-4 py-5">
      <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-xl bg-salitre sm:w-24">
        <Image src={item.imagen} alt={item.nombre} fill sizes="96px" className="object-cover" />
      </div>

      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <Link href={`/productos/${item.productoId}`} className="font-medium hover:underline">
            {item.nombre}
          </Link>
          <p className="text-sm text-gris">Talla {item.talla}</p>
          <p className="text-sm text-gris">{formatearPrecio(item.precio)} c/u</p>
          {item.cantidad >= maximo && (
            <p className="text-sm text-cobre-oscuro">Llegaste al máximo disponible ({maximo}).</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
          <QuantityInput
            valor={item.cantidad}
            max={maximo}
            etiqueta={`Cantidad de ${item.nombre} talla ${item.talla}`}
            onCambio={(cantidad) => cambiarCantidad(item.productoId, item.talla, cantidad)}
          />
          <p className="font-semibold">
            <span className="sr-only">Subtotal: </span>
            {formatearPrecio(item.precio * item.cantidad)}
          </p>
          <button
            type="button"
            onClick={() => eliminar(item.productoId, item.talla)}
            className="flex min-h-11 items-center gap-1 rounded-full px-2 text-sm text-alerta hover:underline"
          >
            <Trash2 aria-hidden className="size-4" />
            Eliminar<span className="sr-only"> {item.nombre} talla {item.talla}</span>
          </button>
        </div>
      </div>
    </li>
  );
}
