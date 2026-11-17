"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/Field";
import type { Categoria } from "@/types";
import type { Filtros, Orden } from "../filtros";

interface Props {
  filtros: Filtros;
  categorias: Categoria[];
  tallas: string[];
  onCambio: (cambios: Partial<Filtros>) => void;
  onLimpiar: () => void;
}

export function CatalogFilters({ filtros, categorias, tallas, onCambio, onLimpiar }: Props) {
  return (
    <form
      role="search"
      aria-label="Filtrar productos"
      className="grid gap-4 rounded-2xl border border-tinta/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]"
      onSubmit={(evento) => evento.preventDefault()}
    >
      <div className="relative">
        <TextField
          label="Buscar por nombre"
          type="search"
          placeholder="Ej: jeans, polera, chaqueta"
          value={filtros.q}
          onChange={(evento) => onCambio({ q: evento.target.value })}
          className="pl-9"
        />
        <Search aria-hidden className="pointer-events-none absolute bottom-3 left-3 size-4 text-gris" />
      </div>

      <SelectField
        label="Categoría"
        value={filtros.categoria}
        onChange={(evento) => onCambio({ categoria: evento.target.value })}
      >
        <option value="">Todas</option>
        {categorias.map((categoria) => (
          <option key={categoria.id} value={categoria.nombre}>
            {categoria.nombre}
          </option>
        ))}
      </SelectField>

      <SelectField label="Talla" value={filtros.talla} onChange={(evento) => onCambio({ talla: evento.target.value })}>
        <option value="">Todas</option>
        {tallas.map((talla) => (
          <option key={talla} value={talla}>
            {talla}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Ordenar por"
        value={filtros.orden}
        onChange={(evento) => onCambio({ orden: evento.target.value as Orden })}
      >
        <option value="">Relevancia</option>
        <option value="precio-asc">Menor precio</option>
        <option value="precio-desc">Mayor precio</option>
      </SelectField>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2 lg:col-span-4">
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-5 accent-cobre"
            checked={filtros.disponible}
            onChange={(evento) => onCambio({ disponible: evento.target.checked })}
          />
          Mostrar solo productos disponibles
        </label>
        <Button variante="texto" tamano="sm" onClick={onLimpiar}>
          Limpiar filtros
        </Button>
      </div>
    </form>
  );
}
