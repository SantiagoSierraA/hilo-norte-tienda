"use client";

import { Minus, Plus } from "lucide-react";

interface Props {
  valor: number;
  min?: number;
  max: number;
  onCambio: (valor: number) => void;
  etiqueta: string;
  id?: string;
}

export function QuantityInput({ valor, min = 1, max, onCambio, etiqueta, id }: Props) {
  return (
    <div className="inline-flex items-center rounded-full border border-tinta/25 bg-white">
      <button
        type="button"
        className="flex size-11 items-center justify-center rounded-full hover:bg-salitre disabled:opacity-40"
        onClick={() => onCambio(valor - 1)}
        disabled={valor <= min}
        aria-label={`Restar uno a ${etiqueta.toLowerCase()}`}
      >
        <Minus aria-hidden className="size-4" />
      </button>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={valor}
        aria-label={etiqueta}
        onChange={(evento) => onCambio(Number(evento.target.value))}
        className="w-12 [appearance:textfield] bg-transparent text-center font-medium [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        className="flex size-11 items-center justify-center rounded-full hover:bg-salitre disabled:opacity-40"
        onClick={() => onCambio(valor + 1)}
        disabled={valor >= max}
        aria-label={`Sumar uno a ${etiqueta.toLowerCase()}`}
      >
        <Plus aria-hidden className="size-4" />
      </button>
    </div>
  );
}
