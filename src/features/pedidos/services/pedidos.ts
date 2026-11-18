import { api, ApiError, siguienteId } from "@/lib/api";
import type { Pedido, PedidoInput } from "@/types";

export function obtenerPedidos() {
  return api.get<Pedido[]>("/pedidos?_sort=fecha&_order=desc");
}

export async function obtenerPedido(id: string) {
  try {
    return await api.get<Pedido>(`/pedidos/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function crearPedido(datos: PedidoInput) {
  const id = siguienteId(await api.get<Pedido[]>("/pedidos"));
  return api.post<Pedido>("/pedidos", { id, ...datos });
}
