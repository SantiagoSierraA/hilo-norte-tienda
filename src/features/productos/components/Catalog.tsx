"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { Categoria, Producto } from "@/types";
import { FILTROS_VACIOS, filtrarProductos, tallasDisponibles, type Filtros } from "../filtros";
import { CatalogFilters } from "./CatalogFilters";
import { ProductGrid } from "./ProductGrid";

interface Props {
  productos: Producto[];
  categorias: Categoria[];
  filtrosIniciales: Filtros;
}

export function Catalog({ productos, categorias, filtrosIniciales }: Props) {
  const [filtros, setFiltros] = useState<Filtros>(filtrosIniciales);

  const resultado = useMemo(() => filtrarProductos(productos, filtros), [productos, filtros]);
  const tallas = useMemo(() => tallasDisponibles(productos), [productos]);

  return (
    <div className="flex flex-col gap-6">
      <CatalogFilters
        filtros={filtros}
        categorias={categorias}
        tallas={tallas}
        onCambio={(cambios) => setFiltros((anteriores) => ({ ...anteriores, ...cambios }))}
        onLimpiar={() => setFiltros(FILTROS_VACIOS)}
      />

      <h2 className="sr-only">Resultados</h2>
      <p aria-live="polite" className="text-sm text-gris">
        {resultado.length === 1 ? "1 producto encontrado" : `${resultado.length} productos encontrados`}
      </p>

      {resultado.length > 0 ? (
        <ProductGrid productos={resultado} />
      ) : (
        <EmptyState
          titulo="No encontramos productos"
          accion={<Button onClick={() => setFiltros(FILTROS_VACIOS)}>Limpiar filtros</Button>}
        >
          <p>
            Ningún producto cumple con todos los filtros elegidos. Prueba con otra talla o categoría:
            por ejemplo, pantalones y jeans usan tallas numéricas (34 a 46).
          </p>
        </EmptyState>
      )}
    </div>
  );
}
