import type { EstadoPedido } from "@/types";

const estilos: Record<EstadoPedido, string> = {
  Pendiente: "bg-salitre text-tinta",
  Confirmado: "bg-cobre/10 text-cobre-oscuro",
  "En preparación": "bg-cobre/10 text-cobre-oscuro",
  Enviado: "bg-pampa/10 text-pampa",
  Entregado: "bg-pampa/15 text-pampa",
};

export function EstadoBadge({ estado }: { estado: EstadoPedido }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${estilos[estado] ?? estilos.Pendiente}`}>
      {estado}
    </span>
  );
}
