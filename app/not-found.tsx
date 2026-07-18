import Link from "next/link";
import { Sparkles, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-astral-bgPrimary text-astral-textLight p-4 text-center">
      <div className="w-16 h-16 rounded-full bg-astral-purple/40 border border-astral-gold/40 flex items-center justify-center mb-6 shadow-gold-glow">
        <Sparkles className="w-8 h-8 text-astral-gold" />
      </div>
      <h2 className="font-heading text-3xl font-bold text-astral-goldLight mb-3">
        404 - Página no encontrada
      </h2>
      <p className="text-sm text-astral-textMuted max-w-md mb-8">
        El camino buscado no existe o ha cambiado de lugar.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-astral-bgPrimary bg-gold-gradient shadow-gold-glow hover:scale-105 transition-all"
      >
        <Home className="w-4 h-4" />
        <span>Volver al Inicio</span>
      </Link>
    </div>
  );
}
