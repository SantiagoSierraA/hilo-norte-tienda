
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
      // Sin caché: el stock y los pedidos cambian mientras se usa la tienda.
      cache: "no-store",
    });
  } catch (error) {
    // Solo un fallo de red es TypeError; los demás errores (incluidos los internos de Next) se relanzan.
    if (!(error instanceof TypeError)) throw error;
    throw new ApiError(
      "No se pudo conectar con la API. Revisa que JSON Server esté corriendo (npm run api).",
      0,
    );
  }

  if (!response.ok) {
    throw new ApiError(`La API respondió con el error ${response.status}.`, response.status);
  }
  return response.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  put: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PUT", body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PATCH", body: JSON.stringify(body) }),
  delete: (path: string) => request<unknown>(path, { method: "DELETE" }),
};

export function siguienteId(items: { id: string }[]): string {
  const max = items.reduce((mayor, item) => Math.max(mayor, Number(item.id) || 0), 0);
  return String(max + 1);
}
