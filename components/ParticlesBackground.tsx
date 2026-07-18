"use client";

import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    loadSlim(tsParticles).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 pointer-events-none"
      options={{
        background: {
          color: { value: "transparent" },
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" },
          },
          modes: {
            grab: {
              distance: 140,
              links: { opacity: 0.3, color: "#d4af37" },
            },
          },
        },
        particles: {
          color: { value: ["#d4af37", "#a855f7", "#fef08a", "#ffffff"] },
          move: {
            enable: true,
            speed: { min: 0.3, max: 0.9 },
            direction: "none",
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
          number: {
            density: { enable: true, width: 900, height: 900 },
            value: 70,
          },
          opacity: {
            value: { min: 0.2, max: 0.75 },
            animation: {
              enable: true,
              speed: 0.8,
              sync: false,
            },
          },
          size: {
            value: { min: 1, max: 2.8 },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
