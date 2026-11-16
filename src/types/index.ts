
export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string; // db.json guarda el nombre de la categoría, no su id
  tallas: string[];
  imagen: string;
  stock: number;
  destacado: boolean;
  marca: string;
  color: string;
  sku: string;
  fechaIngreso: string;
}

export type ProductoInput = Omit<Producto, "id">;

export interface ItemPedido {
  productoId: string;
  nombre: string;
  talla: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export type EstadoPedido = "Pendiente" | "Confirmado" | "En preparación" | "Enviado" | "Entregado";

export interface Pedido {
  id: string;
  cliente: string;
  correo: string;
  direccion: string;
  productos: ItemPedido[];
  total: number;
  fecha: string;
  estado: EstadoPedido;
}

export type PedidoInput = Omit<Pedido, "id">;
