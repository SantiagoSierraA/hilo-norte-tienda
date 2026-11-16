import { LoaderCircle } from "lucide-react";

export function Spinner({ texto = "Cargando..." }: { texto?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-gris">
      <LoaderCircle aria-hidden className="size-6 animate-spin" />
      <span>{texto}</span>
    </div>
  );
}
