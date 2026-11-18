"use client";

import { Pencil, Star, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { TextField } from "@/components/ui/Field";
import { cambiarDestacado, eliminarProducto } from "@/features/productos/services/productos";
import { formatearPrecio } from "@/lib/format";
import type { Producto } from "@/types";

type Mensaje = { tipo: "exito" | "error"; texto: string } | null;

export function AdminProductTable({ productosIniciales, mensajeInicial }: { productosIniciales: Producto[]; mensajeInicial?: string }) {
  const [productos, setProductos] = useState(productosIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [aEliminar, setAEliminar] = useState<Producto | null>(null);
  const [procesando, setProcesando] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<Mensaje>(mensajeInicial ? { tipo: "exito", texto: mensajeInicial } : null);

  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return texto
      ? productos.filter((p) => p.nombre.toLowerCase().includes(texto) || p.sku.toLowerCase().includes(texto))
      : productos;
  }, [productos, busqueda]);

  const alternarDestacado = async (producto: Producto) => {
    setProcesando(producto.id);
    try {
      const actualizado = await cambiarDestacado(producto.id, !producto.destacado);
      setProductos((lista) => lista.map((p) => (p.id === producto.id ? actualizado : p)));
      setMensaje({
        tipo: "exito",
        texto: `"${producto.nombre}" ${actualizado.destacado ? "ahora es destacado" : "ya no es destacado"}.`,
      });
    } catch {
      setMensaje({ tipo: "error", texto: `No se pudo actualizar "${producto.nombre}". Revisa que la API esté corriendo.` });
    } finally {
      setProcesando(null);
    }
  };

  const confirmarEliminacion = async () => {
    if (!aEliminar) return;
    setProcesando(aEliminar.id);
    try {
      await eliminarProducto(aEliminar.id);
      setProductos((lista) => lista.filter((p) => p.id !== aEliminar.id));
      setMensaje({ tipo: "exito", texto: `Se eliminó "${aEliminar.nombre}" del catálogo.` });
    } catch {
      setMensaje({ tipo: "error", texto: `No se pudo eliminar "${aEliminar.nombre}". Inténtalo de nuevo.` });
    } finally {
      setProcesando(null);
      setAEliminar(null);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      {mensaje && <Alert tipo={mensaje.tipo}>{mensaje.texto}</Alert>}

      <div className="max-w-sm">
        <TextField
          label="Buscar por nombre o SKU"
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
        />
      </div>
      <p aria-live="polite" className="text-sm text-gris">
        Mostrando {visibles.length} de {productos.length} productos
      </p>

      <div className="overflow-x-auto rounded-2xl border border-tinta/10 bg-white">
        <table className="w-full min-w-[52rem] text-left text-sm">
          <caption className="sr-only">Productos del catálogo</caption>
          <thead className="bg-salitre/60 text-xs tracking-wide text-gris uppercase">
            <tr>
              <th scope="col" className="px-4 py-3">Producto</th>
              <th scope="col" className="px-4 py-3">Categoría</th>
              <th scope="col" className="px-4 py-3 text-right">Precio</th>
              <th scope="col" className="px-4 py-3 text-right">Stock</th>
              <th scope="col" className="px-4 py-3 text-center">Destacado</th>
              <th scope="col" className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tinta/10">
            {visibles.map((producto) => (
              <tr key={producto.id}>
                <th scope="row" className="px-4 py-3 font-medium">
                  <div className="flex items-center gap-3">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-salitre">
                      <Image src={producto.imagen} alt="" fill sizes="48px" className="object-cover" />
                    </div>
                    <div>
                      <Link href={`/productos/${producto.id}`} className="hover:underline">
                        {producto.nombre}
                      </Link>
                      <p className="text-xs font-normal text-gris">{producto.sku}</p>
                    </div>
                  </div>
                </th>
                <td className="px-4 py-3">{producto.categoria}</td>
                <td className="px-4 py-3 text-right">{formatearPrecio(producto.precio)}</td>
                <td className={`px-4 py-3 text-right font-medium ${producto.stock === 0 ? "text-alerta" : ""}`}>
                  {producto.stock}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => alternarDestacado(producto)}
                    disabled={procesando === producto.id}
                    aria-pressed={producto.destacado}
                    aria-label={`Destacado: ${producto.nombre}`}
                    className="inline-flex size-11 items-center justify-center rounded-full hover:bg-salitre disabled:opacity-50"
                  >
                    <Star aria-hidden className={`size-5 ${producto.destacado ? "fill-cobre text-cobre" : "text-gris"}`} />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <Link
                      href={`/admin/productos/${producto.id}/editar`}
                      className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 font-medium text-cobre hover:bg-salitre"
                    >
                      <Pencil aria-hidden className="size-4" />
                      Editar<span className="sr-only"> {producto.nombre}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAEliminar(producto)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-full px-3 font-medium text-alerta hover:bg-alerta/10"
                    >
                      <Trash2 aria-hidden className="size-4" />
                      Eliminar<span className="sr-only"> {producto.nombre}</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        abierto={aEliminar !== null}
        titulo="¿Eliminar este producto?"
        textoConfirmar="Sí, eliminar"
        procesando={procesando === aEliminar?.id}
        onCancelar={() => setAEliminar(null)}
        onConfirmar={confirmarEliminacion}
      >
        <p>
          Se eliminará <strong className="text-tinta">{aEliminar?.nombre}</strong> del catálogo. Esta acción no se puede
          deshacer.
        </p>
      </ConfirmDialog>
    </div>
  );
}
