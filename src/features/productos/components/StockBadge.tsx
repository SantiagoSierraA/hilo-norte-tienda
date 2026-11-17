export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) {
    return <span className="rounded-full bg-alerta/10 px-2.5 py-1 text-xs font-semibold text-alerta">Agotado</span>;
  }
  if (stock <= 3) {
    return (
      <span className="rounded-full bg-cobre/10 px-2.5 py-1 text-xs font-semibold text-cobre-oscuro">
        Últimas {stock} unidades
      </span>
    );
  }
  return <span className="rounded-full bg-pampa/10 px-2.5 py-1 text-xs font-semibold text-pampa">Disponible</span>;
}
