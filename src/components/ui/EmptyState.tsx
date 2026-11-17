import type { ReactNode } from "react";

export function EmptyState({ titulo, children, accion }: { titulo: string; children?: ReactNode; accion?: ReactNode }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-tinta/20 bg-white px-6 py-14 text-center">
      <p className="font-display text-2xl font-semibold">{titulo}</p>
      {children && <div className="max-w-md text-gris">{children}</div>}
      {accion}
    </div>
  );
}
