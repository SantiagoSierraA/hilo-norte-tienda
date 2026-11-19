import type { Categoria } from "@/types";

export interface ProductoFormValores {
  nombre: string;
  descripcion: string;
  precio: string;
  stock: string;
  categoria: string;
  tallas: string[];
  imagen: string;
  marca: string;
  color: string;
  sku: string;
  destacado: boolean;
}

export type ErroresProducto = Partial<Record<keyof ProductoFormValores, string>>;

export function validarProducto(valores: ProductoFormValores, categorias: Categoria[]): ErroresProducto {
  const errores: ErroresProducto = {};
  const precio = Number(valores.precio);
  const stock = Number(valores.stock);

  if (!valores.nombre.trim()) errores.nombre = "El nombre no puede estar vacío.";
  else if (valores.nombre.trim().length < 3) errores.nombre = "El nombre debe tener al menos 3 caracteres.";

  if (!valores.descripcion.trim()) errores.descripcion = "Agrega una descripción del producto.";

  if (valores.precio.trim() === "" || Number.isNaN(precio)) errores.precio = "Ingresa un precio numérico.";
  else if (precio < 0) errores.precio = "El precio no puede ser negativo.";
  else if (!Number.isInteger(precio)) errores.precio = "El precio debe ser un número entero en pesos.";

  if (valores.stock.trim() === "" || Number.isNaN(stock)) errores.stock = "Ingresa el stock.";
  else if (stock < 0) errores.stock = "El stock no puede ser negativo.";
  else if (!Number.isInteger(stock)) errores.stock = "El stock debe ser un número entero.";

  if (!categorias.some((categoria) => categoria.nombre === valores.categoria))
    errores.categoria = "Selecciona una categoría existente.";

  if (valores.tallas.length === 0) errores.tallas = "Selecciona al menos una talla.";

  if (!valores.imagen.trim()) errores.imagen = "Ingresa la URL de la imagen.";
  else if (!/^https:\/\/\S+$/.test(valores.imagen.trim())) errores.imagen = "La imagen debe ser una URL que empiece con https://.";

  if (!valores.sku.trim()) errores.sku = "Ingresa el código SKU.";

  return errores;
}
