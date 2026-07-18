"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Shield, Moon, Compass } from "lucide-react";
import { BUSINESS_INFO } from "../lib/constants";

export default function AboutSection() {
  const stats = [
    { label: "Años de Experiencia", value: "48+", icon: Compass },
    { label: "Consultas Realizadas", value: "10,000+", icon: Sparkles },
    { label: "Atención Confidencial", value: "100%", icon: Shield },
  ];

  return (
    <section id="sobre-mi" className="relative py-24 bg-astral-bgSecondary/60 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-astral-purple/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-astral-gold/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Portrait Image with Mystic Aura */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer Golden Glow & Pulsing Ring */}
              <div className="absolute -inset-4 rounded-full bg-gold-gradient opacity-40 blur-xl group-hover:opacity-70 transition-opacity duration-500 animate-pulse-glow" />
              
              {/* Decorative SVG Ring Orbit */}
              <div className="absolute -inset-6 rounded-full border border-astral-gold/30 border-dashed animate-[spin_40s_linear_infinite]" />

              {/* Image Container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-astral-gold/60 shadow-gold-glow-lg bg-astral-bgCard">
                <Image
                  src="/images/maestra-samara.png"
                  alt="Maestra Samara - Guía Espiritual"
                  fill
                  sizes="(max-width: 768px) 256px, 384px"
                  className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-4 right-4 glass-panel px-4 py-2 rounded-full border border-astral-gold/50 flex items-center gap-2 shadow-gold-glow">
                <Moon className="w-4 h-4 text-astral-gold" />
                <span className="text-xs font-bold text-astral-goldLight uppercase tracking-wider">
                  Guía Ancestral
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text & Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="flex items-center gap-2 text-astral-gold text-xs font-semibold uppercase tracking-widest mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Sobre la Guía Espiritual</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-astral-textLight leading-tight mb-6">
              Sabiduría, Tradición y Luz en tu <span className="text-gold-gradient">Camino</span>
            </h2>

            <div className="space-y-4 text-astral-textMuted text-base sm:text-lg leading-relaxed mb-8">
              <p>
                Soy la <strong className="text-astral-textLight font-semibold">Maestra Samara</strong>, con más de <span className="text-astral-gold font-bold">48 años de experiencia</span> consagrada al estudio y práctica de las artes místicas, la lectura de tarot y los rituales ancestrales andinos en La Paz, Bolivia.
              </p>
              <p>
                A lo largo de casi cinco décadas he guiado a miles de personas a encontrar respuestas en momentos de incertidumbre, sanar heridas emocionales, retornar el amor a sus vidas y liberarse de energías oscuras que bloqueaban su prosperidad.
              </p>
              <p>
                Mi compromiso es brindarte una atención compasiva, honesta y 100% confidencial, ya sea en nuestra consulta presencial en La Paz o desde la comodidad de tu hogar vía online.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-astral-gold/20">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <div className="flex items-center gap-1.5 text-astral-gold mb-1">
                    <stat.icon className="w-4 h-4" />
                    <span className="font-heading text-2xl sm:text-3xl font-bold text-astral-goldLight">
                      {stat.value}
                    </span>
                  </div>
                  <span className="text-xs text-astral-textMuted">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
