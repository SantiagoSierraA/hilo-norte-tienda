import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 bg-tinta text-arena">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <section aria-labelledby="footer-tienda">
          <h2 id="footer-tienda" className="font-display text-lg font-semibold">
            Hilo Norte
          </h2>
          <p className="mt-2 text-sm text-arena/80">
            Ropa y accesorios para el día a día, pensados en el norte de Chile.
          </p>
        </section>

        <section aria-labelledby="footer-contacto">
          <h2 id="footer-contacto" className="font-semibold">
            Contacto
          </h2>
          <address className="mt-2 flex flex-col gap-1 text-sm not-italic text-arena/80">
            <span>Av. Angamos 0610, Antofagasta</span>
            <span>Lunes a sábado, 10:00 a 20:00</span>
            <a href="mailto:contacto@hilonorte.cl" className="underline-offset-4 hover:underline">
              contacto@hilonorte.cl
            </a>
          </address>
        </section>

        <nav aria-labelledby="footer-enlaces">
          <h2 id="footer-enlaces" className="font-semibold">
            Enlaces
          </h2>
          <ul className="mt-2 flex flex-col gap-1 text-sm text-arena/80">
            <li>
              <Link href="/productos" className="underline-offset-4 hover:underline">
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/carrito" className="underline-offset-4 hover:underline">
                Carrito
              </Link>
            </li>
            <li>
              <Link href="/pedidos" className="underline-offset-4 hover:underline">
                Mis pedidos
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="border-t border-arena/15 py-4 text-center text-xs text-arena/70">
        © 2026 Hilo Norte · Proyecto académico, sin pagos reales.
      </p>
    </footer>
  );
}
