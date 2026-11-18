import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";
import { EstadoBadge } from "@/features/pedidos/components/EstadoBadge";
import { obtenerPedidos } from "@/features/pedidos/services/pedidos";
import { formatearFecha, formatearPrecio } from "@/lib/format";

export const metadata: Metadata = {
  title: "Historial de pedidos",
  description: "Consulta los pedidos realizados en Hilo Norte, su estado y su total.",
};

export default async function PedidosPage() {
  const pedidos = await obtenerPedidos();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-display text-4xl font-semibold">Historial de pedidos</h1>
        <p className="mt-1 text-gris">{pedidos.length} pedidos registrados, del más reciente al más antiguo.</p>
      </header>

      {pedidos.length === 0 ? (
        <EmptyState titulo="Aún no hay pedidos" accion={<ButtonLink href="/productos">Ir al catálogo</ButtonLink>}>
          <p>Cuando confirmes una compra, aparecerá aquí.</p>
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-tinta/10 bg-white">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <caption className="sr-only">Pedidos realizados</caption>
            <thead className="bg-salitre/60 text-xs tracking-wide text-gris uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">Pedido</th>
                <th scope="col" className="px-4 py-3">Comprador</th>
                <th scope="col" className="px-4 py-3">Fecha</th>
                <th scope="col" className="px-4 py-3 text-right">Productos</th>
                <th scope="col" className="px-4 py-3 text-right">Total</th>
                <th scope="col" className="px-4 py-3">Estado</th>
                <th scope="col" className="px-4 py-3">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tinta/10">
              {pedidos.map((pedido) => (
                <tr key={pedido.id}>
                  <th scope="row" className="px-4 py-3 font-semibold">#{pedido.id}</th>
                  <td className="px-4 py-3">{pedido.cliente}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-gris">{formatearFecha(pedido.fecha)}</td>
                  <td className="px-4 py-3 text-right">
                    {pedido.productos.reduce((suma, item) => suma + item.cantidad, 0)}
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{formatearPrecio(pedido.total)}</td>
                  <td className="px-4 py-3">
                    <EstadoBadge estado={pedido.estado} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/pedidos/${pedido.id}`} className="font-medium text-cobre hover:underline">
                      Ver detalle<span className="sr-only"> del pedido {pedido.id}</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
