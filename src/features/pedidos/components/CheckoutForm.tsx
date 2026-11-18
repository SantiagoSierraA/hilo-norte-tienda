"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TextField } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/Spinner";
import { useCart } from "@/features/carrito/CartContext";
import { formatearPrecio } from "@/lib/format";
import { confirmarCompra, StockError, type DatosComprador } from "../services/checkout";
import { validarComprador, type ErroresComprador } from "../validaciones";

const DATOS_VACIOS: DatosComprador = { cliente: "", correo: "", direccion: "" };

export function CheckoutForm() {
  const router = useRouter();
  const { items, cargado, total, cantidadTotal, vaciar } = useCart();
  const [datos, setDatos] = useState<DatosComprador>(DATOS_VACIOS);
  const [errores, setErrores] = useState<ErroresComprador>({});
  const [procesando, setProcesando] = useState(false);
  const [errorCompra, setErrorCompra] = useState<{ titulo: string; detalles: string[] } | null>(null);
  const [confirmado, setConfirmado] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);

  if (!cargado) return <Spinner texto="Cargando tu carrito..." />;
  if (confirmado) return <Spinner texto="Compra confirmada. Preparando tu comprobante..." />;

  if (items.length === 0) {
    return (
      <EmptyState titulo="No hay productos para comprar" accion={<ButtonLink href="/productos">Ir al catálogo</ButtonLink>}>
        <p>Tu carrito está vacío. Agrega productos antes de finalizar la compra.</p>
      </EmptyState>
    );
  }

  const cambiar = (campo: keyof DatosComprador, valor: string) => {
    setDatos((anteriores) => ({ ...anteriores, [campo]: valor }));
    if (errores[campo]) setErrores((anteriores) => ({ ...anteriores, [campo]: undefined }));
  };

  const enviar = async (evento: FormEvent) => {
    evento.preventDefault();
    setErrorCompra(null);
    const encontrados = validarComprador(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      formulario.current?.querySelector<HTMLInputElement>(`[name="${Object.keys(encontrados)[0]}"]`)?.focus();
      return;
    }

    setProcesando(true);
    try {
      const datosLimpios = {
        cliente: datos.cliente.trim(),
        correo: datos.correo.trim().toLowerCase(),
        direccion: datos.direccion.trim(),
      };
      const pedido = await confirmarCompra(datosLimpios, items);
      setConfirmado(true);
      vaciar();
      router.push(`/checkout/confirmacion/${pedido.id}`);
    } catch (error) {
      setErrorCompra(
        error instanceof StockError
          ? { titulo: "Algunos productos cambiaron de stock", detalles: [...error.problemas, "Ajusta tu carrito e inténtalo de nuevo."] }
          : {
              titulo: "No pudimos registrar tu compra",
              detalles: [error instanceof Error ? error.message : "Ocurrió un error inesperado.", "Tu carrito se mantiene sin cambios."],
            },
      );
    } finally {
      setProcesando(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <form ref={formulario} onSubmit={enviar} noValidate aria-labelledby="titulo-datos" className="flex flex-col gap-5">
        <h2 id="titulo-datos" className="text-lg font-semibold">
          Datos de entrega
        </h2>
        <TextField
          label="Nombre del comprador"
          name="cliente"
          autoComplete="name"
          value={datos.cliente}
          onChange={(evento) => cambiar("cliente", evento.target.value)}
          error={errores.cliente}
          required
        />
        <TextField
          label="Correo electrónico"
          name="correo"
          type="email"
          autoComplete="email"
          value={datos.correo}
          onChange={(evento) => cambiar("correo", evento.target.value)}
          error={errores.correo}
          ayuda="Te enviaremos la confirmación a este correo."
          required
        />
        <TextField
          label="Dirección de entrega"
          name="direccion"
          autoComplete="street-address"
          value={datos.direccion}
          onChange={(evento) => cambiar("direccion", evento.target.value)}
          error={errores.direccion}
          ayuda="Calle, número y ciudad."
          required
        />

        {Object.values(errores).some(Boolean) && (
          <Alert tipo="error" titulo="Revisa los datos marcados">
            <p>Corrige los campos con error para confirmar la compra.</p>
          </Alert>
        )}

        {errorCompra && (
          <Alert tipo="error" titulo={errorCompra.titulo}>
            <ul className="list-disc pl-4">
              {errorCompra.detalles.map((detalle) => (
                <li key={detalle}>{detalle}</li>
              ))}
            </ul>
          </Alert>
        )}

        <Button type="submit" tamano="lg" className="self-start" disabled={procesando} aria-busy={procesando}>
          {procesando ? "Procesando compra..." : `Confirmar compra por ${formatearPrecio(total)}`}
        </Button>
      </form>

      <aside aria-labelledby="titulo-pedido" className="h-fit rounded-2xl border border-tinta/10 bg-white p-6">
        <h2 id="titulo-pedido" className="text-lg font-semibold">
          Productos seleccionados ({cantidadTotal})
        </h2>
        <ul className="mt-4 flex flex-col gap-3 text-sm">
          {items.map((item) => (
            <li key={`${item.productoId}-${item.talla}`} className="flex justify-between gap-3">
              <span>
                {item.cantidad} × {item.nombre} <span className="text-gris">(talla {item.talla})</span>
              </span>
              <span className="shrink-0 font-medium">{formatearPrecio(item.precio * item.cantidad)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-tinta/10 pt-3 text-lg font-semibold">
          <span>Total</span>
          <span>{formatearPrecio(total)}</span>
        </p>
        <ButtonLink href="/carrito" variante="texto" tamano="sm" className="mt-3">
          Modificar carrito
        </ButtonLink>
      </aside>
    </div>
  );
}
