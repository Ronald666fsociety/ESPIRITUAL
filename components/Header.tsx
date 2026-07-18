"use client";

import { useState } from "react";
import { Sparkles, Menu, X, PhoneCall } from "lucide-react";
import { BUSINESS_INFO } from "../lib/constants";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryWaUrl = getWhatsAppLink(
    BUSINESS_INFO.phones.primaryRaw,
    "Hola Maestra Samara, deseo hacer una consulta."
  );

  const navLinks = [
    { name: "Inicio", href: "#inicio" },
    { name: "Sobre mí", href: "#sobre-mi" },
    { name: "Servicios", href: "#servicios" },
    { name: "Cómo Funciona", href: "#como-funciona" },
    { name: "Contacto", href: "#contacto" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-astral-purple/40 border border-astral-gold/40 group-hover:border-astral-gold transition-colors shadow-gold-glow">
              <Sparkles className="w-5 h-5 text-astral-gold animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-wider text-astral-goldLight group-hover:text-astral-gold transition-colors">
                Maestra Samara
              </span>
              <span className="text-[10px] tracking-widest text-astral-textMuted uppercase">
                Guía Espiritual
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-astral-textMuted hover:text-astral-goldLight transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-astral-gold after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Header Button */}
          <div className="hidden md:flex items-center">
            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase text-astral-bgPrimary bg-gold-gradient hover:shadow-gold-glow-lg transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Consulta Ahora</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-lg text-astral-gold hover:text-astral-goldLight hover:bg-astral-purple/30 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-astral-gold/20 px-4 pt-4 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-astral-textLight hover:text-astral-gold hover:bg-astral-purple/30 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-astral-bgPrimary bg-gold-gradient shadow-gold-glow"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Consulta por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
