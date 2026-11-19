import type { DatosComprador } from "./services/checkout";

export type ErroresComprador = Partial<Record<keyof DatosComprador, string>>;

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarComprador(datos: DatosComprador): ErroresComprador {
  const errores: ErroresComprador = {};
  const nombre = datos.cliente.trim();
  const direccion = datos.direccion.trim();

  if (!nombre) errores.cliente = "Ingresa tu nombre.";
  else if (nombre.length < 3) errores.cliente = "El nombre debe tener al menos 3 caracteres.";
  else if (!/^[\p{L}\s'.-]+$/u.test(nombre)) errores.cliente = "El nombre solo puede tener letras y espacios.";

  if (!datos.correo.trim()) errores.correo = "Ingresa tu correo electrónico.";
  else if (!CORREO.test(datos.correo.trim())) errores.correo = "Ingresa un correo válido, por ejemplo nombre@correo.cl.";

  if (!direccion) errores.direccion = "Ingresa la dirección de entrega.";
  else if (direccion.length < 8 || !/\d/.test(direccion))
    errores.direccion = "Incluye calle, número y ciudad. Ejemplo: Av. Brasil 1234, Antofagasta.";

  return errores;
}
