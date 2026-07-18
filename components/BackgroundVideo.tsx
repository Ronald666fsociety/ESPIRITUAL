"use client";

import { useEffect, useState } from "react";

export default function BackgroundVideo() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
      {/* Video Loop Layer: Ritual Candles, Flames & Sacred Smoke */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/nanobanana-poster.png"
        className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105 filter contrast-125 saturate-150 mix-blend-screen"
      >
        <source src="/videos/nanobanana-background.mp4" type="video/mp4" />
      </video>

      {/* Dynamic Cosmic & Mystic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-astral-bgPrimary/80 via-astral-bgPrimary/60 to-astral-bgPrimary" />

      {/* Pulsing Sacred Golden Aura & Incense Smoke Effect */}
      <div className="absolute inset-0 opacity-40 mix-blend-color-dodge animate-pulse bg-[radial-gradient(circle_at_50%_40%,rgba(107,33,168,0.45)_0%,rgba(212,175,55,0.25)_40%,transparent_75%)]" />
    </div>
  );
}
