"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface ItemCarrito {
  productoId: string;
  nombre: string;
  precio: number;
  imagen: string;
  talla: string;
  cantidad: number;
  stock: number;
}

interface CartContextValue {
  items: ItemCarrito[];
  cargado: boolean;
  cantidadTotal: number;
  total: number;
  agregar: (item: ItemCarrito) => void;
  cambiarCantidad: (productoId: string, talla: string, cantidad: number) => void;
  eliminar: (productoId: string, talla: string) => void;
  vaciar: () => void;
  cantidadDeProducto: (productoId: string) => number;
}

const CLAVE_STORAGE = "hilo-norte-carrito";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [cargado, setCargado] = useState(false);

  // localStorage solo existe en el navegador: leerlo en el render causaría un error de hidratación.
  /* eslint-disable react-hooks/set-state-in-effect -- sincronización inicial con localStorage */
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE_STORAGE);
      if (guardado) setItems(JSON.parse(guardado));
    } catch {
      localStorage.removeItem(CLAVE_STORAGE);
    }
    setCargado(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (cargado) localStorage.setItem(CLAVE_STORAGE, JSON.stringify(items));
  }, [items, cargado]);

  const cantidadDeProducto = (productoId: string) =>
    items.filter((item) => item.productoId === productoId).reduce((suma, item) => suma + item.cantidad, 0);

  const agregar = (nuevo: ItemCarrito) => {
    setItems((actuales) => {
      const existe = actuales.find((item) => item.productoId === nuevo.productoId && item.talla === nuevo.talla);
      if (!existe) return [...actuales, nuevo];
      return actuales.map((item) =>
        item === existe ? { ...item, cantidad: item.cantidad + nuevo.cantidad, stock: nuevo.stock } : item,
      );
    });
  };

  // El tope es el stock menos lo que ya ocupan las otras tallas del mismo producto.
  const cambiarCantidad = (productoId: string, talla: string, cantidad: number) => {
    setItems((actuales) => {
      const otrasTallas = actuales
        .filter((item) => item.productoId === productoId && item.talla !== talla)
        .reduce((suma, item) => suma + item.cantidad, 0);
      return actuales.map((item) =>
        item.productoId === productoId && item.talla === talla
          ? { ...item, cantidad: Math.max(1, Math.min(Math.floor(cantidad), item.stock - otrasTallas)) }
          : item,
      );
    });
  };

  const eliminar = (productoId: string, talla: string) => {
    setItems((actuales) => actuales.filter((item) => !(item.productoId === productoId && item.talla === talla)));
  };

  const vaciar = () => setItems([]);

  const cantidadTotal = items.reduce((suma, item) => suma + item.cantidad, 0);
  const total = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ items, cargado, cantidadTotal, total, agregar, cambiarCantidad, eliminar, vaciar, cantidadDeProducto }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contexto = useContext(CartContext);
  if (!contexto) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return contexto;
}
