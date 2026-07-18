"use client";

import { useEffect } from "react";
import { Sparkles, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-astral-bgPrimary text-astral-textLight p-4 text-center">
      <div className="w-16 h-16 rounded-full bg-astral-purple/40 border border-astral-gold/40 flex items-center justify-center mb-6 shadow-gold-glow">
        <Sparkles className="w-8 h-8 text-astral-gold animate-pulse" />
      </div>
      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-astral-goldLight mb-3">
        Ha ocurrido una interrupción energética
      </h2>
      <p className="text-sm text-astral-textMuted max-w-md mb-8">
        Por favor intenta recargar la sesión para continuar navegando.
      </p>
      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-astral-bgPrimary bg-gold-gradient shadow-gold-glow hover:scale-105 transition-all"
      >
        <RefreshCw className="w-4 h-4" />
        <span>Reintentar</span>
      </button>
    </div>
  );
}
