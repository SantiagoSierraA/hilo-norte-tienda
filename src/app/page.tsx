import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { ProductGrid } from "@/features/productos/components/ProductGrid";
import { obtenerCategorias, obtenerDestacados } from "@/features/productos/services/productos";

export default async function Home() {
  const [destacados, categorias] = await Promise.all([obtenerDestacados(), obtenerCategorias()]);

  return (
    <div className="flex flex-col gap-16">
      <section aria-labelledby="titulo-portada" className="relative overflow-hidden rounded-3xl bg-tinta text-arena">
        <div className="relative z-10 flex max-w-2xl flex-col gap-5 px-6 pt-14 pb-20 sm:px-12 sm:py-20">
          <p className="text-sm font-medium tracking-widest text-arena/80 uppercase">Colección Norte Urbano</p>
          <h1 id="titulo-portada" className="font-display text-4xl leading-tight font-semibold sm:text-6xl">
            Ropa hecha para el sol, el viento y la ciudad.
          </h1>
          <p className="text-lg text-arena/85">
            Poleras, jeans, chaquetas y zapatillas con tallas y stock al día. Revisa el total antes de
            comprar y recibe tu pedido en casa.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/productos" tamano="lg">
              Ver catálogo
            </ButtonLink>
            <ButtonLink href="#destacados" tamano="lg" variante="secundario">
              Novedades
            </ButtonLink>
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute right-0 bottom-0 h-16 w-full opacity-90 sm:h-1/2 sm:w-2/3">
          <path d="M0 140 Q120 80 240 130 T480 110 T600 120 V200 H0Z" className="fill-cobre/70" />
          <path d="M0 170 Q150 120 300 165 T600 150 V200 H0Z" className="fill-cobre" />
        </svg>
      </section>

      <section id="destacados" aria-labelledby="titulo-destacados" className="scroll-mt-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="titulo-destacados" className="font-display text-3xl font-semibold">
              Productos destacados
            </h2>
            <p className="text-gris">Las novedades de la temporada.</p>
          </div>
          <Link href="/productos" className="font-medium text-cobre underline-offset-4 hover:underline">
            Ver todo el catálogo
          </Link>
        </div>
        {destacados.length > 0 ? (
          <ProductGrid productos={destacados.slice(0, 8)} />
        ) : (
          <p className="text-gris">Pronto tendremos novedades.</p>
        )}
      </section>

      <section aria-labelledby="titulo-categorias">
        <h2 id="titulo-categorias" className="font-display mb-6 text-3xl font-semibold">
          Compra por categoría
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {categorias.map((categoria) => (
            <li key={categoria.id}>
              <Link
                href={`/productos?categoria=${encodeURIComponent(categoria.nombre)}`}
                className="flex h-full flex-col gap-1 rounded-2xl border border-tinta/10 bg-white p-4 transition-colors hover:border-cobre"
              >
                <span className="font-semibold">{categoria.nombre}</span>
                <span className="text-sm text-gris">{categoria.descripcion}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
