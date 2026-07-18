"use client";

import { motion } from "framer-motion";
import { MessageSquare, UserCheck, Sparkles, HelpCircle } from "lucide-react";
import { STEPS } from "../lib/constants";

const iconMap = [MessageSquare, UserCheck, Sparkles];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 bg-astral-bgSecondary/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-astral-gold text-xs font-semibold uppercase tracking-widest mb-3"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Proceso Sencillo y Confidencial</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-astral-textLight leading-tight mb-4"
          >
            ¿Cómo Funciona la <span className="text-gold-gradient">Consulta Online?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-astral-textMuted"
          >
            Tres simples pasos para conectar con la sabiduría ancestral y recibir la guía que necesitas desde cualquier lugar del mundo.
          </motion.p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((step, index) => {
            const Icon = iconMap[index] || Sparkles;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative p-8 rounded-2xl glass-panel border border-astral-gold/25 hover:border-astral-gold/60 transition-all duration-300 shadow-md hover:shadow-gold-glow flex flex-col items-center text-center group"
              >
                {/* Step Number Tag */}
                <div className="absolute -top-4 px-4 py-1 rounded-full bg-gold-gradient text-astral-bgPrimary font-bold text-xs shadow-gold-glow uppercase tracking-widest">
                  Paso {step.step}
                </div>

                {/* Step Icon */}
                <div className="w-16 h-16 rounded-2xl bg-astral-purple/40 border border-astral-gold/40 flex items-center justify-center text-astral-gold mt-4 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-gold-glow">
                  <Icon className="w-8 h-8 animate-pulse" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl font-bold text-astral-textLight mb-3 group-hover:text-astral-goldLight transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-astral-textMuted leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
