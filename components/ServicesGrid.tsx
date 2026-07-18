"use client";

import { motion } from "framer-motion";
import { Sparkles, Moon } from "lucide-react";
import { SERVICES } from "../lib/constants";
import ServiceCard from "./ServiceCard";

export default function ServicesGrid() {
  return (
    <section id="servicios" className="relative py-24 bg-astral-bgPrimary overflow-hidden">
      {/* Radiant Ambient Background Glows */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-astral-purple/25 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-astral-gold/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-astral-gold text-xs font-semibold uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-4 h-4" />
            <span>Servicios Espirituales Especializados</span>
            <Moon className="w-4 h-4" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-astral-textLight leading-tight mb-4"
          >
            Orientación Mística y <span className="text-gold-gradient">Trabajos de Luz</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-astral-textMuted leading-relaxed"
          >
            Selecciona la consulta o trabajo espiritual que mejor responda a tu necesidad. Haz clic para contactar directamente a la Maestra Samara por WhatsApp.
          </motion.p>

          <div className="mystic-divider max-w-xs mx-auto mt-6" />
        </div>

        {/* 8 Services Grid (1 col mobile / 2 col tablet / 4 col desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
