"use client";

import { Sparkles, Moon, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "../lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-astral-bgSecondary border-t border-astral-gold/20 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-astral-gold/15">
          
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-astral-purple/50 border border-astral-gold/40">
                <Sparkles className="w-4 h-4 text-astral-gold" />
              </div>
              <span className="font-heading text-xl font-bold text-astral-goldLight">
                Maestra Samara
              </span>
            </div>
            <p className="text-xs text-astral-textMuted max-w-sm">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-astral-gold mt-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.location} • Consultas Online y Presenciales</span>
            </div>
          </div>

          {/* Nav Quick Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-astral-textMuted font-medium">
            <a href="#inicio" className="hover:text-astral-gold transition-colors">
              Inicio
            </a>
            <a href="#sobre-mi" className="hover:text-astral-gold transition-colors">
              Sobre mí
            </a>
            <a href="#servicios" className="hover:text-astral-gold transition-colors">
              Servicios
            </a>
            <a href="#como-funciona" className="hover:text-astral-gold transition-colors">
              Cómo Funciona
            </a>
            <a href="#contacto" className="hover:text-astral-gold transition-colors">
              Contacto
            </a>
          </nav>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-astral-textMuted/70 text-center sm:text-left">
          <p>© {currentYear} Maestra Samara — Guía Espiritual. Todos los derechos reservados.</p>
          <div className="flex items-center gap-1 text-astral-gold/80">
            <Moon className="w-3.5 h-3.5" />
            <span>Consultas 100% Confidenciales y Respetuosas</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
