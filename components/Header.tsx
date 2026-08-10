import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        
        {/* Logo de la marca */}
        <Link href="/" className="group flex items-center gap-3 transition">
          <div className="relative h-10 w-10 overflow-hidden transition-transform group-hover:scale-105">
            <Image
              src="/logo.svg"
              alt="Entre Nudos Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium tracking-tight text-stone-800 transition group-hover:text-rose-700">
              Entre Nudos
            </span>
            <span className="-mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-stone-400">
              Creaciones
            </span>
          </div>
        </Link>

        {/* Navegación Principal */}
        <nav className="flex items-center gap-6 text-sm font-medium text-stone-600">
          <Link href="/pulseras" className="transition hover:text-rose-700">
            Pulseras
          </Link>
          <Link href="/amigurumis" className="transition hover:text-rose-700">
            Manualidades
          </Link>
        </nav>

      </div>
    </header>
  );
}