import type { Metadata } from "next";
import { CheckoutForm } from "@/features/pedidos/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Finalizar compra",
  description: "Ingresa tus datos de entrega y confirma tu compra en Hilo Norte.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-4xl font-semibold">Finalizar compra</h1>
      <CheckoutForm />
    </div>
  );
}
