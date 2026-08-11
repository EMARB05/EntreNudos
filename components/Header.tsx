"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-2 transition hover:opacity-80"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo.svg"
            alt="Entre Nudos Logo"
            width={38}
            height={38}
            className="rounded-full object-contain"
            priority
          />
          <span className="font-serif text-lg font-medium text-stone-800 sm:text-xl">
            Entre Nudos
          </span>
        </Link>

        {/* Navegación para ESCRITORIO (Oculta en móviles) */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-700 md:flex">
          <Link href="/" className="transition hover:text-rose-800">
            Inicio
          </Link>
          <Link href="/pulseras" className="transition hover:text-rose-800">
            Pulseras
          </Link>
          <Link href="/amigurumis" className="transition hover:text-rose-800">
            Amigurumis
          </Link>
        </nav>

        {/* Botón Menú Hamburguesa para MÓVILES */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-stone-700 transition hover:bg-stone-100 md:hidden"
          aria-label="Abrir menú"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Menú Desplegable MÓVIL */}
      {isOpen && (
        <nav className="border-t border-stone-100 bg-white px-6 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-4 text-base font-medium text-stone-700">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="py-1 transition hover:text-rose-800"
            >
              Inicio
            </Link>
            <Link
              href="/pulseras"
              onClick={() => setIsOpen(false)}
              className="py-1 transition hover:text-rose-800"
            >
              Pulseras
            </Link>
            <Link
              href="/amigurumis"
              onClick={() => setIsOpen(false)}
              className="py-1 transition hover:text-rose-800"
            >
              Amigurumis
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}