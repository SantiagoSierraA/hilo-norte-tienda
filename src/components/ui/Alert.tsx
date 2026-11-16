import { CircleAlert, CircleCheck, Info } from "lucide-react";
import type { ReactNode } from "react";

type Tipo = "info" | "exito" | "error";

const estilos: Record<Tipo, string> = {
  info: "border-tinta/15 bg-white text-tinta",
  exito: "border-pampa/30 bg-pampa/10 text-pampa",
  error: "border-alerta/30 bg-alerta/10 text-alerta",
};

const iconos = { info: Info, exito: CircleCheck, error: CircleAlert };

export function Alert({ tipo = "info", titulo, children }: { tipo?: Tipo; titulo?: string; children?: ReactNode }) {
  const Icono = iconos[tipo];
  return (
    <div role={tipo === "error" ? "alert" : "status"} className={`flex gap-3 rounded-xl border p-4 ${estilos[tipo]}`}>
      <Icono aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="flex flex-col gap-1 text-sm">
        {titulo && <p className="font-semibold">{titulo}</p>}
        {children}
      </div>
    </div>
  );
}
