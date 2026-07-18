"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MapPin, MessageSquare, ChevronDown, Sparkles, Globe } from "lucide-react";
import { BUSINESS_INFO, FAQS } from "../lib/constants";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const primaryWa = getWhatsAppLink(
    BUSINESS_INFO.phones.primaryRaw,
    "Hola Maestra Samara, deseo contactarle a su línea principal."
  );

  const secondaryWa = getWhatsAppLink(
    BUSINESS_INFO.phones.secondaryRaw,
    "Hola Maestra Samara, deseo contactarle a su línea secundaria."
  );

  return (
    <section id="contacto" className="relative py-24 bg-astral-bgPrimary overflow-hidden">
      {/* Glow overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-astral-purple/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-astral-gold text-xs font-semibold uppercase tracking-widest mb-3"
          >
            <Sparkles className="w-4 h-4" />
            <span>Contacto Directo & Atención</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-astral-textLight leading-tight mb-4"
          >
            Agenda tu Consulta <span className="text-gold-gradient">Hoy Mismo</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-astral-textMuted"
          >
            La Maestra Samara te atiende personalmente. Escríbenos a cualquiera de nuestras dos líneas oficiales de WhatsApp.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Cards & Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="p-8 rounded-2xl glass-panel border border-astral-gold/30 shadow-gold-glow">
              <h3 className="font-heading text-2xl font-bold text-astral-goldLight mb-6 flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-astral-gold" />
                Líneas de WhatsApp Oficiales
              </h3>

              <div className="space-y-4">
                {/* Primary Number Card */}
                <a
                  href={primaryWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-astral-purple/30 border border-astral-gold/40 hover:bg-astral-purple/50 hover:border-astral-gold transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-astral-whatsapp/20 border border-astral-whatsapp/50 flex items-center justify-center text-astral-whatsapp group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-astral-gold uppercase tracking-wider block">
                        Línea Principal
                      </span>
                      <span className="text-lg font-bold text-astral-textLight">
                        {BUSINESS_INFO.phones.primary}
                      </span>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-gold-gradient text-astral-bgPrimary shadow-sm">
                    Escribir
                  </span>
                </a>

                {/* Secondary Number Card */}
                <a
                  href={secondaryWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-astral-purple/30 border border-astral-gold/30 hover:bg-astral-purple/50 hover:border-astral-gold transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-astral-whatsapp/20 border border-astral-whatsapp/50 flex items-center justify-center text-astral-whatsapp group-hover:scale-110 transition-transform">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-astral-gold uppercase tracking-wider block">
                        Línea Secundaria
                      </span>
                      <span className="text-lg font-bold text-astral-textLight">
                        {BUSINESS_INFO.phones.secondary}
                      </span>
                    </div>
                  </div>
                  <span className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-astral-purple/50 text-astral-goldLight border border-astral-gold/30 group-hover:bg-gold-gradient group-hover:text-astral-bgPrimary transition-all">
                    Escribir
                  </span>
                </a>
              </div>
            </div>

            {/* Location & Modality Info */}
            <div className="p-6 rounded-2xl glass-panel border border-astral-gold/20 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-astral-gold shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-bold text-astral-gold uppercase tracking-wider block">Ubicación</span>
                  <span className="text-sm font-semibold text-astral-textLight">{BUSINESS_INFO.location}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-astral-gold shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-bold text-astral-gold uppercase tracking-wider block">Modalidad</span>
                  <span className="text-sm font-semibold text-astral-textLight">{BUSINESS_INFO.modalities}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: FAQs Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-4"
          >
            <h3 className="font-heading text-2xl font-bold text-astral-goldLight mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-astral-gold" />
              Preguntas Frecuentes
            </h3>

            <div className="space-y-4">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-xl glass-panel border border-astral-gold/20 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-astral-textLight hover:text-astral-gold transition-colors"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-astral-gold shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="px-5 pb-5 text-xs sm:text-sm text-astral-textMuted leading-relaxed border-t border-astral-gold/10 pt-3"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
