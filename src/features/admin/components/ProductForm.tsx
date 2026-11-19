"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { actualizarProducto, crearProducto } from "@/features/productos/services/productos";
import { fechaActualIso } from "@/lib/format";
import type { Categoria, Producto, ProductoInput } from "@/types";
import { validarProducto, type ErroresProducto, type ProductoFormValores } from "../validaciones";

interface Props {
  categorias: Categoria[];
  tallas: string[];
  producto?: Producto;
}

function valoresIniciales(producto?: Producto): ProductoFormValores {
  return {
    nombre: producto?.nombre ?? "",
    descripcion: producto?.descripcion ?? "",
    precio: producto ? String(producto.precio) : "",
    stock: producto ? String(producto.stock) : "",
    categoria: producto?.categoria ?? "",
    tallas: producto?.tallas ?? [],
    imagen: producto?.imagen ?? "https://placehold.co/600x800/ECE7E1/252525.png?text=Hilo+Norte",
    marca: producto?.marca ?? "",
    color: producto?.color ?? "",
    sku: producto?.sku ?? "",
    destacado: producto?.destacado ?? false,
  };
}

export function ProductForm({ categorias, tallas, producto }: Props) {
  const router = useRouter();
  const [valores, setValores] = useState(() => valoresIniciales(producto));
  const [errores, setErrores] = useState<ErroresProducto>({});
  const [guardando, setGuardando] = useState(false);
  const [errorApi, setErrorApi] = useState("");
  const formulario = useRef<HTMLFormElement>(null);

  const cambiar = <K extends keyof ProductoFormValores>(campo: K, valor: ProductoFormValores[K]) => {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }));
    if (errores[campo]) setErrores((anteriores) => ({ ...anteriores, [campo]: undefined }));
  };

  const alternarTalla = (talla: string) =>
    cambiar(
      "tallas",
      valores.tallas.includes(talla)
        ? valores.tallas.filter((t) => t !== talla)
        : tallas.filter((t) => t === talla || valores.tallas.includes(t)),
    );

  const enviar = async (evento: FormEvent) => {
    evento.preventDefault();
    setErrorApi("");
    const encontrados = validarProducto(valores, categorias);
    setErrores(encontrados);
    const primero = Object.keys(encontrados)[0];
    if (primero) {
      formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }

    const datos: ProductoInput = {
      nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(),
      precio: Number(valores.precio),
      stock: Number(valores.stock),
      categoria: valores.categoria,
      tallas: valores.tallas,
      imagen: valores.imagen.trim(),
      marca: valores.marca.trim(),
      color: valores.color.trim(),
      sku: valores.sku.trim().toUpperCase(),
      destacado: valores.destacado,
      fechaIngreso: producto?.fechaIngreso ?? fechaActualIso().slice(0, 10),
    };

    setGuardando(true);
    try {
      if (producto) await actualizarProducto(producto.id, datos);
      else await crearProducto(datos);
      router.push(`/admin/productos?ok=${producto ? "editado" : "creado"}`);
      router.refresh();
    } catch (error) {
      setErrorApi(error instanceof Error ? error.message : "No se pudo guardar el producto.");
      setGuardando(false);
    }
  };

  return (
    <form ref={formulario} onSubmit={enviar} noValidate className="grid gap-5 rounded-2xl border border-tinta/10 bg-white p-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <TextField label="Nombre" name="nombre" value={valores.nombre} onChange={(e) => cambiar("nombre", e.target.value)} error={errores.nombre} required />
      </div>
      <div className="sm:col-span-2">
        <TextAreaField
          label="Descripción"
          name="descripcion"
          value={valores.descripcion}
          onChange={(e) => cambiar("descripcion", e.target.value)}
          error={errores.descripcion}
          required
        />
      </div>
      <TextField
        label="Precio (CLP)"
        name="precio"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        value={valores.precio}
        onChange={(e) => cambiar("precio", e.target.value)}
        error={errores.precio}
        required
      />
      <TextField
        label="Stock"
        name="stock"
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        value={valores.stock}
        onChange={(e) => cambiar("stock", e.target.value)}
        error={errores.stock}
        required
      />
      <SelectField
        label="Categoría"
        name="categoria"
        value={valores.categoria}
        onChange={(e) => cambiar("categoria", e.target.value)}
        error={errores.categoria}
        required
      >
        <option value="">Selecciona una categoría</option>
        {categorias.map((categoria) => (
          <option key={categoria.id} value={categoria.nombre}>
            {categoria.nombre}
          </option>
        ))}
      </SelectField>
      <TextField label="SKU" name="sku" value={valores.sku} onChange={(e) => cambiar("sku", e.target.value)} error={errores.sku} ayuda="Ejemplo: ROP-0121" required />
      <TextField label="Marca" name="marca" value={valores.marca} onChange={(e) => cambiar("marca", e.target.value)} />
      <TextField label="Color" name="color" value={valores.color} onChange={(e) => cambiar("color", e.target.value)} />
      <div className="sm:col-span-2">
        <TextField label="URL de la imagen" name="imagen" type="url" value={valores.imagen} onChange={(e) => cambiar("imagen", e.target.value)} error={errores.imagen} required />
      </div>

      <fieldset className="sm:col-span-2" aria-describedby={errores.tallas ? "tallas-error" : undefined}>
        <legend className="mb-2 text-sm font-medium">Tallas disponibles</legend>
        <div className="flex flex-wrap gap-2">
          {tallas.map((talla, indice) => (
            <label key={talla} className="cursor-pointer">
              <input
                type="checkbox"
                name={indice === 0 ? "tallas" : undefined}
                value={talla}
                checked={valores.tallas.includes(talla)}
                onChange={() => alternarTalla(talla)}
                className="peer sr-only"
              />
              <span className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-tinta/25 px-3 text-sm font-medium peer-checked:border-tinta peer-checked:bg-tinta peer-checked:text-arena peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobre">
                {talla}
              </span>
            </label>
          ))}
        </div>
        {errores.tallas && (
          <p id="tallas-error" className="mt-1.5 text-sm font-medium text-alerta">
            {errores.tallas}
          </p>
        )}
      </fieldset>

      <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium sm:col-span-2">
        <input type="checkbox" className="size-5 accent-cobre" checked={valores.destacado} onChange={(e) => cambiar("destacado", e.target.checked)} />
        Marcar como producto destacado (aparece en la portada)
      </label>

      {Object.values(errores).some(Boolean) && (
        <div className="sm:col-span-2">
          <Alert tipo="error" titulo="Revisa los campos marcados">
            <p>El producto no se guardó porque hay datos inválidos.</p>
          </Alert>
        </div>
      )}
      {errorApi && (
        <div className="sm:col-span-2">
          <Alert tipo="error" titulo="No se pudo guardar">
            <p>{errorApi}</p>
          </Alert>
        </div>
      )}

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" disabled={guardando} aria-busy={guardando}>
          {guardando ? "Guardando..." : producto ? "Guardar cambios" : "Crear producto"}
        </Button>
        <ButtonLink href="/admin/productos" variante="secundario">
          Cancelar
        </ButtonLink>
      </div>
    </form>
  );
}
