import type { ItemCarrito } from "@/features/carrito/CartContext";
import { actualizarStock, obtenerProducto } from "@/features/productos/services/productos";
import { fechaActualIso } from "@/lib/format";
import type { ItemPedido, Pedido, Producto } from "@/types";
import { crearPedido } from "./pedidos";

export interface DatosComprador {
  cliente: string;
  correo: string;
  direccion: string;
}

export class StockError extends Error {
  constructor(public problemas: string[]) {
    super("No hay stock suficiente para completar la compra.");
    this.name = "StockError";
  }
}

export async function confirmarCompra(comprador: DatosComprador, items: ItemCarrito[]): Promise<Pedido> {
  const ids = [...new Set(items.map((item) => item.productoId))];
  const productos = new Map<string, Producto | null>(
    await Promise.all(ids.map(async (id) => [id, await obtenerProducto(id)] as const)),
  );

  const problemas: string[] = [];
  for (const id of ids) {
    const producto = productos.get(id);
    const delProducto = items.filter((item) => item.productoId === id);
    const pedidas = delProducto.reduce((suma, item) => suma + item.cantidad, 0);

    if (!producto) {
      problemas.push(`"${delProducto[0].nombre}" ya no está disponible en la tienda.`);
      continue;
    }
    const tallaInvalida = delProducto.find((item) => !producto.tallas.includes(item.talla));
    if (tallaInvalida) problemas.push(`"${producto.nombre}" ya no tiene la talla ${tallaInvalida.talla}.`);
    if (pedidas > producto.stock) {
      problemas.push(
        producto.stock === 0
          ? `"${producto.nombre}" se agotó.`
          : `"${producto.nombre}": pediste ${pedidas} y solo quedan ${producto.stock}.`,
      );
    }
  }
  if (problemas.length > 0) throw new StockError(problemas);

  const lineas: ItemPedido[] = items.map((item) => {
    const precioUnitario = productos.get(item.productoId)!.precio;
    return {
      productoId: item.productoId,
      nombre: item.nombre,
      talla: item.talla,
      cantidad: item.cantidad,
      precioUnitario,
      subtotal: precioUnitario * item.cantidad,
    };
  });

  const pedido = await crearPedido({
    ...comprador,
    productos: lineas,
    total: lineas.reduce((suma, linea) => suma + linea.subtotal, 0),
    fecha: fechaActualIso(),
    estado: "Confirmado",
  });

  await Promise.all(
    ids.map((id) => {
      const producto = productos.get(id)!;
      const vendidas = items.filter((item) => item.productoId === id).reduce((suma, item) => suma + item.cantidad, 0);
      return actualizarStock(id, producto.stock - vendidas);
    }),
  );

  return pedido;
}
