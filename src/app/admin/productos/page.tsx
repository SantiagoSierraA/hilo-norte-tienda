import { Plus } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { AdminProductTable } from "@/features/admin/components/AdminProductTable";
import { obtenerProductos } from "@/features/productos/services/productos";

export const metadata: Metadata = {
  title: "Administración de productos",
  robots: { index: false },
};

const MENSAJES: Record<string, string> = {
  creado: "Producto creado correctamente.",
  editado: "Cambios guardados correctamente.",
};

export default async function AdminProductosPage({ searchParams }: PageProps<"/admin/productos">) {
  const [productos, { ok }] = await Promise.all([obtenerProductos(), searchParams]);
  const mensaje = typeof ok === "string" ? MENSAJES[ok] : undefined;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold">Administración</h1>
          <p className="mt-1 text-gris">Registra, edita y elimina productos del catálogo.</p>
        </div>
        <ButtonLink href="/admin/productos/nuevo">
          <Plus aria-hidden className="size-5" />
          Nuevo producto
        </ButtonLink>
      </header>
      <AdminProductTable key={mensaje ?? "lista"} productosIniciales={productos} mensajeInicial={mensaje} />
    </div>
  );
}
