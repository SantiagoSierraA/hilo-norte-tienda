"use client";

import { useState } from "react";
import { ButtonLink, Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { formatearPrecio } from "@/lib/format";
import { useCart } from "../CartContext";
import { CartItem } from "./CartItem";

export function CartView() {
  const { items, cargado, cantidadTotal, total, vaciar } = useCart();
  const [confirmarVaciar, setConfirmarVaciar] = useState(false);

  if (!cargado) return <Spinner texto="Cargando tu carrito..." />;

  if (items.length === 0) {
    return (
      <EmptyState titulo="Tu carrito está vacío" accion={<ButtonLink href="/productos">Ir al catálogo</ButtonLink>}>
        <p>Agrega productos desde el catálogo para ver aquí el detalle y el total de tu compra.</p>
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <section aria-labelledby="titulo-productos">
        <div className="flex items-center justify-between">
          <h2 id="titulo-productos" className="text-lg font-semibold">
            Productos ({cantidadTotal})
          </h2>
          <Button variante="texto" tamano="sm" onClick={() => setConfirmarVaciar(true)}>
            Vaciar carrito
          </Button>
        </div>
        <ul className="divide-y divide-tinta/10">
          {items.map((item) => (
            <CartItem key={`${item.productoId}-${item.talla}`} item={item} />
          ))}
        </ul>
      </section>

      <aside aria-labelledby="titulo-resumen" className="h-fit rounded-2xl border border-tinta/10 bg-white p-6 lg:sticky lg:top-24">
        <h2 id="titulo-resumen" className="text-lg font-semibold">
          Resumen de la compra
        </h2>
        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-gris">Subtotal ({cantidadTotal} productos)</dt>
            <dd>{formatearPrecio(total)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gris">Envío</dt>
            <dd>Gratis</dd>
          </div>
          <div className="mt-2 flex justify-between border-t border-tinta/10 pt-3 text-lg font-semibold">
            <dt>Total</dt>
            <dd>{formatearPrecio(total)}</dd>
          </div>
        </dl>
        <ButtonLink href="/checkout" tamano="lg" className="mt-6 w-full">
          Continuar con la compra
        </ButtonLink>
        <ButtonLink href="/productos" variante="texto" className="mt-2 w-full">
          Seguir comprando
        </ButtonLink>
      </aside>

      <ConfirmDialog
        abierto={confirmarVaciar}
        titulo="¿Vaciar el carrito?"
        textoConfirmar="Sí, vaciar"
        onCancelar={() => setConfirmarVaciar(false)}
        onConfirmar={() => {
          vaciar();
          setConfirmarVaciar(false);
        }}
      >
        <p>Se quitarán los {cantidadTotal} productos de tu carrito. Esta acción no se puede deshacer.</p>
      </ConfirmDialog>
    </div>
  );
}
