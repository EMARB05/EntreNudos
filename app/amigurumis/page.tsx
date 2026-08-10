import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { getProductsByCategory } from "@/data/products";

export const metadata: Metadata = {
  title: "Manualidades y amigurumis tejidos a mano",
  description:
    "Amigurumis y manualidades tejidas a crochet, ideales para regalar. Diseños únicos hechos 100% a mano.",
};

export default function AmigurumisPage() {
  const amigurumis = getProductsByCategory("amigurumis");

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-10 text-center">
        <p className="mb-2 text-sm uppercase tracking-widest text-rose-700">
          Colección
        </p>
        <h1 className="font-serif text-3xl text-stone-800">Manualidades</h1>
        <p className="mx-auto mt-3 max-w-xl text-stone-600">
          Amigurumis tejidos a crochet, pensados como detalle o regalo.
          Cada uno hecho a mano, con tiempo y cariño.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {amigurumis.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  );
}