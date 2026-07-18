import type { Metadata } from "next";
import { Cinzel, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maestra Samara — Guía Espiritual | Lectura de Tarot & Sanación en La Paz, Bolivia",
  description:
    "Guía espiritual ancestral con 48 años de experiencia. Consultas de tarot, cartas, coca, velas, liberaciones espirituales, amarres de amor y mesas a la Pachamama en La Paz, Bolivia y Online.",
  keywords: [
    "Maestra Samara",
    "guía espiritual La Paz Bolivia",
    "lectura de tarot Bolivia",
    "lectura de coca La Paz",
    "lectura de cartas online",
    "amarres de amor",
    "liberaciones espirituales",
    "ofrendas a la Pachamama",
    "limpia espiritual",
  ],
  authors: [{ name: "Maestra Samara" }],
  openGraph: {
    title: "Maestra Samara — Guía Espiritual Ancestral",
    description:
      "48 años guiando caminos hacia el amor, la prosperidad y la serenidad. Consulta presencial en La Paz, Bolivia y consultas Online.",
    type: "website",
    locale: "es_BO",
    siteName: "Maestra Samara",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-astral-bgPrimary text-astral-textLight antialiased selection:bg-astral-gold/30 selection:text-astral-goldLight">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
