export type Category = "pulseras" | "amigurumis";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  price: number; // en euros, ej: 8.5
  description: string;
  images: string[]; // rutas dentro de /public/productos/
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: "pulsera-lila-macrame",
    name: "Pulsera lila de macramé",
    category: "pulseras",
    price: 8.5,
    description:
      "Pulsera tejida a mano con hilo encerado en tono lila. Diseño ajustable con nudo corredizo.",
    images: ["/productos/pulseraLila.png"],
    featured: true,
  },
  {
    slug: "pulsera-roja-cuentas",
    name: "Pulsera roja con cuentas doradas",
    category: "pulseras",
    price: 9.5,
    description:
      "Pulsera de macramé en rojo con detalle de cuentas doradas y verdes. Cierre ajustable.",
    images: ["/productos/pulseraRojaDorada.png"],
    featured: true,
  },
   {
    slug: "pulsera-azul-y-blanco",
    name: "Pulsera Cuentas Azul y Blanco",
    category: "pulseras",
    price: 9.5,
    description:
      "Pulsera artesanal tejida con delicadas cuentas en tonos azul y blanco. Un diseño elegante y romántico, perfecto para llevar un detalle especial contigo o regalar a alguien que quieres.",
    images: ["/productos/pulseraAzul.png"],
    featured: true,
  },
  
  {
    slug: "amigurumi-cerdita",
    name: "Cerdita tejida a mano",
    category: "amigurumis",
    price: 18,
    description:
      "Amigurumi tejido a crochet a mano, ideal para regalo. Relleno hipoalergénico.",
    images: ["/productos/cerdita.png"],
    featured: true,
  },
   {
    slug: "amigurumi-arbolito",
    name: "Árbol de Pájaros de Crochet",
    category: "amigurumis",
    price: 20,
    description:
      "Decoración artesanal hecha a mano con un árbol de crochet y pequeños pajaritos de colores. Un diseño alegre y original que aporta un toque natural y acogedor a cualquier espacio.",
    images: ["/productos/arbolconPajaros.png"]
  },
  {
    slug: "amigurumi-osito-miel",
    name: "Osito tejido con tarrito de miel",
    category: "amigurumis",
    price: 20,
    description:
      "Osito amigurumi tejido a mano con detalle de tarrito de miel incluido.",
    images: ["/productos/osito.png"],
  },
  {
    slug: "amigurumi-trio-minions-ganchillo",
    name: "Tío de amigurumis inspirados en los Minions",
    category: "amigurumis",
    price: 25.0, 
    description:
      "Completa tu colección con este adorable trío de personajes inspirados en los Minions: Kevin (alto), Bob (bajo y con dos ojos) y Stuart (un ojo). Tejidos 100% a mano a crochet con hilo de algodón de alta calidad. Incluye los tres personajes que se muestran en la imagen. Un regalo artesanal perfecto.",
    images: ["/productos/dibujo-amaarillos.png"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}