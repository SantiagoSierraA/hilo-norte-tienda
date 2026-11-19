"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { QuantityInput } from "@/components/ui/QuantityInput";
import { useCart } from "@/features/carrito/CartContext";
import type { Producto } from "@/types";

export function AddToCart({ producto }: { producto: Producto }) {
  const { agregar, cantidadDeProducto, cargado } = useCart();
  const [talla, setTalla] = useState(producto.tallas.length === 1 ? producto.tallas[0] : "");
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState("");
  const [agregado, setAgregado] = useState("");

  // El stock se comparte entre tallas: se descuenta lo que ya está en el carrito.
  const enCarrito = cargado ? cantidadDeProducto(producto.id) : 0;
  const disponible = Math.max(0, producto.stock - enCarrito);

  if (producto.stock <= 0) {
    return (
      <Alert tipo="error" titulo="Producto agotado">
        <p>Por ahora no quedan unidades. Revisa otros productos de la categoría {producto.categoria}.</p>
      </Alert>
    );
  }

  const enviar = (evento: FormEvent) => {
    evento.preventDefault();
    setAgregado("");
    if (!talla) return setError("Selecciona una talla.");
    if (!Number.isInteger(cantidad) || cantidad < 1) return setError("La cantidad debe ser un número entero mayor que 0.");
    if (cantidad > disponible) {
      return setError(
        disponible === 0
          ? "Ya tienes en el carrito todo el stock disponible de este producto."
          : `Solo puedes agregar ${disponible} unidad${disponible === 1 ? "" : "es"} más.`,
      );
    }

    agregar({
      productoId: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      talla,
      cantidad,
      stock: producto.stock,
    });
    setError("");
    setAgregado(`Agregaste ${cantidad} × ${producto.nombre} (talla ${talla}).`);
    setCantidad(1);
  };

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Talla</legend>
        <div className="flex flex-wrap gap-2">
          {producto.tallas.map((opcion) => (
            <label key={opcion} className="cursor-pointer">
              <input
                type="radio"
                name="talla"
                value={opcion}
                checked={talla === opcion}
                onChange={() => {
                  setTalla(opcion);
                  setError("");
                }}
                className="peer sr-only"
              />
              <span className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-tinta/25 bg-white px-4 text-sm font-medium peer-checked:border-tinta peer-checked:bg-tinta peer-checked:text-arena peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobre">
                {opcion}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="cantidad" className="text-sm font-medium">
          Cantidad
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <QuantityInput
            id="cantidad"
            valor={cantidad}
            max={Math.max(1, disponible)}
            onCambio={(valor) => {
              setCantidad(valor);
              setError("");
            }}
            etiqueta="Cantidad"
          />
          <span className="text-sm text-gris">
            {disponible} disponible{disponible === 1 ? "" : "s"}
            {enCarrito > 0 && ` (ya tienes ${enCarrito} en el carrito)`}
          </span>
        </div>
      </div>

      {error && <Alert tipo="error">{error}</Alert>}
      {agregado && (
        <Alert tipo="exito" titulo="Producto agregado al carrito">
          <p>
            {agregado}{" "}
            <Link href="/carrito" className="font-semibold underline">
              Ver carrito
            </Link>
          </p>
        </Alert>
      )}

      <Button type="submit" tamano="lg" disabled={disponible === 0}>
        <ShoppingBag aria-hidden className="size-5" />
        Agregar al carrito
      </Button>
    </form>
  );
}
