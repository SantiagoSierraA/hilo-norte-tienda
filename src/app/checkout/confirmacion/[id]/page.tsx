import { CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { obtenerPedido } from "@/features/pedidos/services/pedidos";
import { formatearPrecio } from "@/lib/format";

export const metadata: Metadata = {
  title: "Compra confirmada",
  robots: { index: false },
};

export default async function ConfirmacionPage({ params }: PageProps<"/checkout/confirmacion/[id]">) {
  const { id } = await params;
  const pedido = await obtenerPedido(id);
  if (!pedido) notFound();

  const unidades = pedido.productos.reduce((suma, item) => suma + item.cantidad, 0);

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 py-10 text-center">
      <CircleCheck aria-hidden className="size-14 text-pampa" />
      <h1 className="font-display text-4xl font-semibold">¡Gracias por tu compra, {pedido.cliente.split(" ")[0]}!</h1>
      <p className="text-gris">
        Registramos tu pedido y enviaremos la confirmación a <strong className="text-tinta">{pedido.correo}</strong>.
      </p>

      <dl className="grid w-full grid-cols-2 gap-4 rounded-2xl border border-tinta/10 bg-white p-6 text-left">
        <div>
          <dt className="text-sm text-gris">Número de pedido</dt>
          <dd className="text-2xl font-semibold">#{pedido.id}</dd>
        </div>
        <div>
          <dt className="text-sm text-gris">Total pagado</dt>
          <dd className="text-2xl font-semibold">{formatearPrecio(pedido.total)}</dd>
        </div>
        <div>
          <dt className="text-sm text-gris">Productos</dt>
          <dd className="font-medium">{unidades} unidades</dd>
        </div>
        <div>
          <dt className="text-sm text-gris">Estado</dt>
          <dd className="font-medium">{pedido.estado}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-sm text-gris">Dirección de entrega</dt>
          <dd className="font-medium">{pedido.direccion}</dd>
        </div>
      </dl>

      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href={`/pedidos/${pedido.id}`}>Ver detalle del pedido</ButtonLink>
        <ButtonLink href="/productos" variante="secundario">
          Seguir comprando
        </ButtonLink>
      </div>
    </section>
  );
}
