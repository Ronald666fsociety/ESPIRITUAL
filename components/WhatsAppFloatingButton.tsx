"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "../lib/constants";
import { getWhatsAppLink } from "../lib/whatsapp";

export default function WhatsAppFloatingButton() {
  const waUrl = getWhatsAppLink(
    BUSINESS_INFO.phones.primaryRaw,
    BUSINESS_INFO.defaultWhatsAppMessage
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Label Tooltip */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-astral-whatsapp/40 text-xs font-bold text-astral-textLight shadow-whatsapp-glow hover:border-astral-whatsapp transition-colors"
      >
        <span className="w-2 h-2 rounded-full bg-astral-whatsapp animate-ping" />
        <span>¡Consulta en vivo por WhatsApp!</span>
      </motion.a>

      {/* Floating Circle Button */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Contactar por WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-astral-whatsapp text-white shadow-whatsapp-glow transition-all duration-300 group"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full bg-astral-whatsapp opacity-75 animate-ping pointer-events-none" />
        
        <MessageCircle className="w-7 h-7 fill-white stroke-astral-whatsapp group-hover:rotate-12 transition-transform duration-300 z-10" />
      </motion.a>
    </div>
  );
}
