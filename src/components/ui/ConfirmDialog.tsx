"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./Button";

interface Props {
  abierto: boolean;
  titulo: string;
  children: ReactNode;
  textoConfirmar: string;
  onConfirmar: () => void;
  onCancelar: () => void;
  procesando?: boolean;
}

export function ConfirmDialog({ abierto, titulo, children, textoConfirmar, onConfirmar, onCancelar, procesando }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const elemento = dialogo.current;
    if (!elemento) return;
    if (abierto && !elemento.open) elemento.showModal();
    if (!abierto && elemento.open) elemento.close();
  }, [abierto]);

  return (
    <dialog
      ref={dialogo}
      onCancel={(evento) => {
        evento.preventDefault();
        onCancelar();
      }}
      aria-labelledby="dialogo-titulo"
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl bg-arena p-6 text-tinta shadow-xl backdrop:bg-tinta/50"
    >
      <h2 id="dialogo-titulo" className="font-display text-xl font-semibold">
        {titulo}
      </h2>
      <div className="mt-2 text-gris">{children}</div>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button variante="secundario" onClick={onCancelar} disabled={procesando}>
          Cancelar
        </Button>
        <Button variante="peligro" onClick={onConfirmar} disabled={procesando}>
          {procesando ? "Procesando..." : textoConfirmar}
        </Button>
      </div>
    </dialog>
  );
}
