const pesos = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

const fechaHora = new Intl.DateTimeFormat("es-CL", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** 9990 -> "$9.990" */
export function formatearPrecio(valor: number): string {
  return pesos.format(valor);
}

/** "2026-09-03T05:48:00" -> "3 sept 2026, 05:48" */
export function formatearFecha(iso: string): string {
  const fecha = new Date(iso);
  return Number.isNaN(fecha.getTime()) ? iso : fechaHora.format(fecha);
}

/** Fecha y hora local en el mismo formato que usa db.json (sin zona horaria). */
export function fechaActualIso(): string {
  const ahora = new Date();
  const local = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 19);
}
