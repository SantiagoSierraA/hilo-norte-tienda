import Link from "next/link";
import type { ComponentProps } from "react";

type Variante = "primario" | "secundario" | "peligro" | "texto";
type Tamano = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variantes: Record<Variante, string> = {
  primario: "bg-cobre text-white hover:bg-cobre-oscuro",
  secundario: "border border-tinta/20 bg-white text-tinta hover:border-tinta/40 hover:bg-salitre/50",
  peligro: "bg-alerta text-white hover:bg-alerta/90",
  texto: "text-cobre underline-offset-4 hover:underline",
};

const tamanos: Record<Tamano, string> = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

function clasesBoton(variante: Variante = "primario", tamano: Tamano = "md") {
  return `${base} ${variantes[variante]} ${tamanos[tamano]}`;
}

type ButtonProps = ComponentProps<"button"> & { variante?: Variante; tamano?: Tamano };

export function Button({ variante, tamano, className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={`${clasesBoton(variante, tamano)} ${className}`} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variante?: Variante; tamano?: Tamano };

export function ButtonLink({ variante, tamano, className = "", ...props }: ButtonLinkProps) {
  return <Link className={`${clasesBoton(variante, tamano)} ${className}`} {...props} />;
}
