import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images,
    },
  };
}

// TODO: Reemplazar por el número de WhatsApp real (código de país + número)
const WHATSAPP_NUMBER = "34600000000"; 
const INSTAGRAM_USER = "entrenudoscreaciones";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  // Enlaces directos a redes
  const whatsappMessage = encodeURIComponent(
    `¡Hola! Me interesa pedir el producto: ${product.name} (${product.price.toFixed(2)} €)`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
  const instagramUrl = `https://ig.me/m/${INSTAGRAM_USER}`;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      {/* Botón Volver */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900"

        >
          <img src="/flecha-izquierda.png" className="mx-auto h-10 w-10 object-contain" /> <span>Volver a la tienda</span>
        </Link>
      </div>

      <div className="grid gap-12 sm:grid-cols-2 items-start">
        {/* Imagen del Producto */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100 shadow-sm border border-stone-200/60">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          
          {/* Miniaturas opcionales si hay más de una foto */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <div key={idx} className="relative h-20 w-20 overflow-hidden rounded-lg border border-stone-200">
                  <Image src={img} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Información y Compra */}
        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-700">
            {product.category}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-medium text-stone-800 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-rose-700">
            {product.price.toFixed(2)} €
          </p>

          <p className="mt-6 leading-relaxed text-stone-600">
            {product.description}
          </p>

          {/* Botones de Acción */}
          <div className="mt-8 flex flex-col gap-3">
            

           <a
  href={instagramUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center gap-3 rounded-full bg-rose-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-rose-800"
>
  <img src="/instagram.png" alt="" className="h-5 w-5 brightness-0 invert" />
  <span>Pedir por Instagram MD</span>
</a>
          </div>

          {/* Garantías y Detalles */}
          <div className="mt-10 border-t border-stone-200 pt-6 space-y-3 text-xs text-stone-500">
            <div className="flex items-center gap-2">
              <span>🧵</span>
              <p>Tejido 100% a mano con materiales de alta calidad.</p>
            </div>
            <div className="flex items-center gap-2">
              <span>📦</span>
              <p>Envíos certificados a todo el país.</p>
            </div>
            <div className="flex items-center gap-2">
              <span>⏱️</span>
              <p>Elaboración bajo pedido (2 a 4 días según la pieza).</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}