import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://entre-nudos.vercel.app"), // cambiar cuando tengan dominio propio
  title: {
    default: "Entre Nudos | Pulseras y manualidades artesanales hechas a mano",
    template: "%s | Entre Nudos",
  },
  description:
    "Pulseras de macramé y manualidades tejidas a mano, con diseños únicos llenos de detalles. Hacemos envíos, pide la tuya hoy mismo.",
  keywords: [
    "pulseras artesanales",
    "pulseras macramé",
    "manualidades hechas a mano",
    "amigurumis tejidos",
    "regalos artesanales",
  ],
  openGraph: {
    title: "Entre Nudos | Pulseras y manualidades artesanales hechas a mano",
    description:
      "Diseños únicos de pulseras y manualidades tejidas 100% a mano. Pide la tuya hoy.",
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${poppins.variable} antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}