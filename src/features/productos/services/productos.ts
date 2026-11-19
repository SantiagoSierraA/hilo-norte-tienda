import { api, ApiError, siguienteId } from "@/lib/api";
import type { Categoria, Producto, ProductoInput } from "@/types";

export function obtenerProductos() {
  return api.get<Producto[]>("/productos");
}

export function obtenerDestacados() {
  return api.get<Producto[]>("/productos?destacado=true");
}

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

export async function crearProducto(datos: ProductoInput) {
  const id = siguienteId(await obtenerProductos());
  return api.post<Producto>("/productos", { id, ...datos });
}

export function actualizarProducto(id: string, datos: ProductoInput) {
  return api.put<Producto>(`/productos/${encodeURIComponent(id)}`, { id, ...datos });
}

export function cambiarDestacado(id: string, destacado: boolean) {
  return api.patch<Producto>(`/productos/${encodeURIComponent(id)}`, { destacado });
}

export function eliminarProducto(id: string) {
  return api.delete(`/productos/${encodeURIComponent(id)}`);
}
