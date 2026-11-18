import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EstadoBadge } from "@/features/pedidos/components/EstadoBadge";
import { obtenerPedido } from "@/features/pedidos/services/pedidos";
import { formatearFecha, formatearPrecio } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/pedidos/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: `Pedido #${id}`, robots: { index: false } };
}

export default async function PedidoPage({ params }: PageProps<"/pedidos/[id]">) {
  const { id } = await params;
  const pedido = await obtenerPedido(id);
  if (!pedido) notFound();

  const unidades = pedido.productos.reduce((suma, item) => suma + item.cantidad, 0);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/pedidos" className="text-sm text-gris hover:underline">
        ← Volver al historial
      </Link>

      <header className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl font-semibold">Pedido #{pedido.id}</h1>
        <EstadoBadge estado={pedido.estado} />
      </header>

      <section aria-labelledby="titulo-datos-pedido" className="rounded-2xl border border-tinta/10 bg-white p-6">
        <h2 id="titulo-datos-pedido" className="sr-only">
          Datos del pedido
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-sm text-gris">Comprador</dt>
            <dd className="font-medium">{pedido.cliente}</dd>
          </div>
          <div>
            <dt className="text-sm text-gris">Correo</dt>
            <dd className="font-medium break-all">{pedido.correo}</dd>
          </div>
          <div>
            <dt className="text-sm text-gris">Fecha</dt>
            <dd className="font-medium">{formatearFecha(pedido.fecha)}</dd>
          </div>
          <div>
            <dt className="text-sm text-gris">Dirección de entrega</dt>
            <dd className="font-medium">{pedido.direccion}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="titulo-productos-pedido" className="flex flex-col gap-3">
        <h2 id="titulo-productos-pedido" className="text-lg font-semibold">
          Productos incluidos ({unidades} unidades)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-tinta/10 bg-white">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="bg-salitre/60 text-xs tracking-wide text-gris uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">Producto</th>
                <th scope="col" className="px-4 py-3">Talla</th>
                <th scope="col" className="px-4 py-3 text-right">Cantidad</th>
                <th scope="col" className="px-4 py-3 text-right">Precio unitario</th>
                <th scope="col" className="px-4 py-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tinta/10">
              {pedido.productos.map((item) => (
                <tr key={`${item.productoId}-${item.talla}`}>
                  <th scope="row" className="px-4 py-3 font-medium">
                    <Link href={`/productos/${item.productoId}`} className="hover:underline">
                      {item.nombre}
                    </Link>
                  </th>
                  <td className="px-4 py-3">{item.talla}</td>
                  <td className="px-4 py-3 text-right">{item.cantidad}</td>
                  <td className="px-4 py-3 text-right">{formatearPrecio(item.precioUnitario)}</td>
                  <td className="px-4 py-3 text-right font-medium">{formatearPrecio(item.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-tinta/15 text-base">
                <th scope="row" colSpan={4} className="px-4 py-3 text-right">
                  Total
                </th>
                <td className="px-4 py-3 text-right font-semibold">{formatearPrecio(pedido.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
