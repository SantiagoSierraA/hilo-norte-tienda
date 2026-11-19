import { ButtonLink } from "@/components/ui/Button";

export default function ProductoNoEncontrado() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
      <h1 className="font-display text-3xl font-semibold">Este producto no existe</h1>
      <p className="text-gris">
        Es posible que haya sido eliminado del catálogo o que el enlace tenga un error.
      </p>
      <ButtonLink href="/productos">Volver al catálogo</ButtonLink>
    </section>
  );
}
