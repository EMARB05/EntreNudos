import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { getProductsByCategory } from "@/data/products";

export const metadata: Metadata = {
  title: "Pulseras artesanales hechas a mano",
  description:
    "Pulseras de macramé y cuentas, tejidas 100% a mano con diseños únicos y ajustables. Pide la tuya y recíbela donde estés.",
};

export default function PulserasPage() {
  const pulseras = getProductsByCategory("pulseras");

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-10 text-center">
        <p className="mb-2 text-sm uppercase tracking-widest text-rose-700">
          Colección
        </p>
        <h1 className="font-serif text-3xl text-stone-800">Pulseras</h1>
        <p className="mx-auto mt-3 max-w-xl text-stone-600">
          Cada pulsera está tejida a mano, con nudo ajustable para que se
          adapte a cualquier muñeca. Elegí tu diseño favorito.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {pulseras.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}