import type { Producto } from "@/types";

export type Orden = "" | "precio-asc" | "precio-desc";

export interface Filtros {
  q: string;
  categoria: string;
  talla: string;
  disponible: boolean;
  orden: Orden;
}

export const FILTROS_VACIOS: Filtros = { q: "", categoria: "", talla: "", disponible: false, orden: "" };

export function filtrosDesdeParams(params: Record<string, string | string[] | undefined>): Filtros {
  const texto = (clave: string) => {
    const valor = params[clave];
    return typeof valor === "string" ? valor : "";
  };
  const orden = texto("orden");
  return {
    q: texto("q"),
    categoria: texto("categoria"),
    talla: texto("talla"),
    disponible: texto("disponible") === "1",
    orden: orden === "precio-asc" || orden === "precio-desc" ? orden : "",
  };
}

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function filtrarProductos(productos: Producto[], filtros: Filtros): Producto[] {
  const busqueda = normalizar(filtros.q.trim());

  const resultado = productos.filter(
    (producto) =>
      (!busqueda || normalizar(producto.nombre).includes(busqueda)) &&
      (!filtros.categoria || producto.categoria === filtros.categoria) &&
      (!filtros.talla || producto.tallas.includes(filtros.talla)) &&
      (!filtros.disponible || producto.stock > 0),
  );

  if (filtros.orden === "precio-asc") return [...resultado].sort((a, b) => a.precio - b.precio);
  if (filtros.orden === "precio-desc") return [...resultado].sort((a, b) => b.precio - a.precio);
  return resultado;
}

const ORDEN_TALLAS = ["XS", "S", "M", "L", "XL", "XXL"];

export function tallasDisponibles(productos: Producto[]): string[] {
  const tallas = [...new Set(productos.flatMap((producto) => producto.tallas))];
  const peso = (talla: string) => {
    const letra = ORDEN_TALLAS.indexOf(talla);
    if (letra >= 0) return letra;
    const numero = Number(talla);
    return Number.isNaN(numero) ? 1000 : 100 + numero;
  };
  return tallas.sort((a, b) => peso(a) - peso(b));
}

export function textoAlternativo(producto: Producto): string {
  const color = producto.color.trim() ? ` color ${producto.color.toLowerCase()}` : "";
  return `${producto.nombre}, ${producto.categoria.toLowerCase()}${color}`;
}
