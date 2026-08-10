import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import iconoHechoAMano from "/hecho-a-mano.png"

export default function Home() {
  const destacados = products.filter((p) => p.featured);

  return (
    <main className="bg-stone-40">
{/* Hero con imagen de fondo y degradado lateral */}
<section className="relative overflow-hidden px-6 py-20 sm:py-28">
  {/* Imagen de Fondo */}
  <Image
    src="/hero.png"
    alt="Artesanías de Entre Nudos"
    fill
    priority
    className="object-cover object-right sm:object-center z-0"
  />

  {/* Capa de degradado lateral */}
  <div className="absolute inset-0 bg-gradient-to-r from-stone-50 via-stone-50/90 to-transparent z-10 pointer-events-none" />

  {/* Contenido alineado a la izquierda */}
  <div className="relative z-20 mx-auto max-w-6xl">
    <div className="max-w-xl text-left">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose-700">
        Hecho 100% a mano
      </p>
      <h1 className="font-serif text-4xl leading-tight text-stone-800 sm:text-6xl">
        Entre Nudos
      </h1>
      <p className="mt-4 text-base text-stone-700 sm:text-lg">
        Pulseras y manualidades artesanales con diseños únicos llenos de
        detalles. Cada pieza tejida con cariño, pensada para durar.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/pulseras"
          className="rounded-full bg-rose-700 px-7 py-3 text-sm font-medium text-white shadow-md transition hover:bg-rose-800"
        >
          Ver pulseras
        </Link>
        <Link
          href="/amigurumis"
          className="rounded-full border border-stone-300 bg-white/90 px-7 py-3 text-sm font-medium text-stone-700 shadow-sm transition hover:bg-stone-100"
        >
          Ver manualidades
        </Link>
      </div>
    </div>
  </div>
</section>

      {/* Ventajas / Propuesta de Valor */}
      <section className="border-y border-stone-200 bg-white py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 text-center text-stone-700 sm:grid-cols-3">
          <div>
            <img src="/hecho-a-mano.png" alt="Hecho a mano" className="mx-auto h-13 w-13 object-contain" />
            <p className="font-medium">100% Artesanal</p>
            <p className="text-xs text-stone-500">Diseños únicos e irrepetibles</p>
          </div>
          <div>
            <img src="/camion.png" alt="envio a domicilio" className="mx-auto h-13 w-13 object-contain"/>
            <p className="font-medium">Envíos a domicilio</p>
            <p className="text-xs text-stone-500">Recibe tu pedido en casa</p>
          </div>
          <div>
            <img src="burbuja-de-dialogo.png" className="mx-auto h-13 w-13 object-contain"/>
            <p className="font-medium">Pedidos personalizados</p>
            <p className="text-xs text-stone-500">Pide por MD o WhatsApp</p>
          </div>
        </div>
      </section>

      {/* Destacados */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 font-serif text-2xl text-stone-800">
          Lo más pedido
        </h2>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {destacados.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Categorías */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2">
          <Link
            href="/pulseras"
            className="rounded-2xl bg-rose-50 p-8 text-center transition hover:bg-rose-100"
          >
            <h3 className="font-serif text-xl text-stone-800">Pulseras</h3>
            <p className="mt-2 text-sm text-stone-600">
              Macramé, cuentas y diseños ajustables para cada estilo.
            </p>
          </Link>
          <Link
            href="/amigurumis"
            className="rounded-2xl bg-amber-50 p-8 text-center transition hover:bg-amber-100"
          >
            <h3 className="font-serif text-xl text-stone-800">
              Manualidades
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Amigurumis y detalles tejidos a crochet, ideales para regalar.
            </p>
          </Link>
        </div>
      </section>

      {/* CTA Instagram / Pedidos */}
      <section className="bg-rose-900 py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-3xl">¿Quieres un diseño a medida?</h2>
          <p className="mt-3 text-rose-100">
            Hacemos encargos personalizados para ocasiones especiales. Escríbenos directamente por mensaje directo.
          </p>
          <a
            href="https://instagram.com/entrenudoscreaciones"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-rose-900 transition hover:bg-rose-50"
          >
            Pedir por Instagram MD
          </a>
        </div>
      </section>
    </main>
  );
}