"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Compass,
  Flame,
  Leaf,
  ShieldCheck,
  HeartHandshake,
  Mountain,
  Sparkles,
  ArrowRight,
  LucideIcon,
} from "lucide-react";
import { ServiceItem, BUSINESS_INFO } from "../lib/constants";
import { getWhatsAppLink } from "../lib/whatsapp";

const iconMap: Record<string, LucideIcon> = {
  Layers,
  Compass,
  Flame,
  Leaf,
  ShieldCheck,
  HeartHandshake,
  Mountain,
  Sparkles,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName] || Sparkles;
  
  const waUrl = getWhatsAppLink(
    BUSINESS_INFO.phones.primaryRaw,
    service.whatsappMessage
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-astral-bgCard/90 border border-astral-gold/20 hover:border-astral-gold/60 transition-all duration-300 shadow-lg hover:shadow-gold-glow"
    >
      {/* Subtle background glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gold-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Top Header Row: Icon & Badge */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-astral-purple/30 border border-astral-gold/30 text-astral-gold group-hover:bg-astral-gold group-hover:text-astral-bgPrimary transition-colors duration-300 shadow-sm">
            <IconComponent className="w-6 h-6" />
          </div>

          {service.badge && (
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-astral-gold/15 text-astral-goldLight border border-astral-gold/30">
              {service.badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl font-bold text-astral-textLight group-hover:text-astral-goldLight transition-colors mb-3">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-astral-textMuted leading-relaxed mb-6">
          {service.shortDesc}
        </p>
      </div>

      {/* Action CTA Button */}
      <div className="pt-4 border-t border-astral-gold/15">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-astral-goldLight bg-astral-purple/20 border border-astral-gold/30 hover:bg-gold-gradient hover:text-astral-bgPrimary hover:border-astral-gold transition-all duration-300 group/btn"
        >
          <span>Consultar por WhatsApp</span>
          <ArrowRight className="w-4 h-4 text-astral-gold group-hover/btn:text-astral-bgPrimary group-hover/btn:translate-x-1 transition-all" />
        </a>
      </div>
    </motion.div>
  );
}
