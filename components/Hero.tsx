"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Sparkles, ChevronDown, MessageSquare, Award, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "../lib/constants";
import { getWhatsAppLink } from "../lib/whatsapp";

const ParticlesBackground = dynamic(() => import("./ParticlesBackground"), {
  ssr: false,
});

const BackgroundVideo = dynamic(() => import("./BackgroundVideo"), {
  ssr: false,
});

export default function Hero() {
  const primaryWaUrl = getWhatsAppLink(
    BUSINESS_INFO.phones.primaryRaw,
    BUSINESS_INFO.defaultWhatsAppMessage
  );

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Mystical Video Background Layer */}
      <BackgroundVideo />

      {/* Particle Canvas */}
      <ParticlesBackground />

      {/* Radiant Glowing Background Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-astral-purple/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-astral-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Experience & Location Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-astral-purple/40 border border-astral-gold/30 text-astral-goldLight text-xs sm:text-sm font-medium tracking-wide shadow-gold-glow mb-6"
        >
          <Award className="w-4 h-4 text-astral-gold animate-pulse" />
          <span>48 Años de Experiencia</span>
          <span className="text-astral-gold/60">•</span>
          <MapPin className="w-3.5 h-3.5 text-astral-gold" />
          <span>La Paz, Bolivia</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-astral-textLight leading-tight mb-4"
        >
          Maestra <span className="text-gold-gradient drop-shadow-lg">Samara</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-xl sm:text-2xl md:text-3xl text-astral-textMuted tracking-wider mb-6"
        >
          Guía Espiritual & Sanadora Ancestral
        </motion.p>

        {/* Impact Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-astral-textMuted/90 font-normal leading-relaxed mb-10"
        >
          Descubre la luz y las respuestas a tu destino. Abre tus caminos al amor, la prosperidad y libera tu ser con lecturas ancestrales y trabajos espirituales de alta efectividad.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16"
        >
          <a
            href={primaryWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm sm:text-base font-bold uppercase tracking-wider text-astral-bgPrimary bg-gold-gradient shadow-gold-glow-lg hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Agenda tu Consulta por WhatsApp</span>
          </a>

          <a
            href="#servicios"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase text-astral-goldLight bg-astral-purple/30 border border-astral-gold/40 hover:bg-astral-purple/50 hover:border-astral-gold transition-all duration-300"
          >
            <Sparkles className="w-4 h-4 text-astral-gold" />
            <span>Ver Servicios</span>
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#sobre-mi"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="inline-flex flex-col items-center gap-2 text-astral-textMuted hover:text-astral-gold transition-colors"
        >
          <span className="text-[11px] uppercase tracking-widest text-astral-gold/80">Conoce Más</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="p-2 rounded-full border border-astral-gold/30 bg-astral-purple/20"
          >
            <ChevronDown className="w-4 h-4 text-astral-gold" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
