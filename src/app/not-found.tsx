import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
      <p className="font-display text-6xl font-semibold text-cobre">404</p>
      <h1 className="font-display text-3xl font-semibold">No encontramos esta página</h1>
      <p className="text-gris">
        Puede que el enlace esté mal escrito o que el producto ya no exista en la tienda.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href="/productos">Ver el catálogo</ButtonLink>
        <ButtonLink href="/" variante="secundario">
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}
