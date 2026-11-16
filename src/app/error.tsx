"use client";

import { useEffect } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-lg flex-col gap-4 py-12">
      <h1 className="font-display text-3xl font-semibold">No pudimos cargar esta página</h1>
      <Alert tipo="error" titulo="Error al consultar la información">
        <p>
          Revisa que la API de datos esté corriendo con <code>npm run api</code> y vuelve a intentarlo.
        </p>
      </Alert>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => retry()}>Reintentar</Button>
        <ButtonLink href="/" variante="secundario">
          Volver al inicio
        </ButtonLink>
      </div>
    </section>
  );
}
