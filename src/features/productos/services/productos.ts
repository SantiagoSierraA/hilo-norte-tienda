import { api, ApiError } from "@/lib/api";
import type { Categoria, Producto } from "@/types";

export function obtenerProductos() {
  return api.get<Producto[]>("/productos");
}

export function obtenerDestacados() {
  return api.get<Producto[]>("/productos?destacado=true");
}

/** Devuelve null si el producto no existe, para mostrar la página 404. */
export async function obtenerProducto(id: string) {
  try {
    return await api.get<Producto>(`/productos/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export function obtenerCategorias() {
  return api.get<Categoria[]>("/categorias");
}

export function actualizarStock(id: string, stock: number) {
  return api.patch<Producto>(`/productos/${encodeURIComponent(id)}`, { stock });
}
