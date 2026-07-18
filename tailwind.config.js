/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        astral: {
          bgPrimary: "#0d0221",
          bgSecondary: "#1a0533",
          bgCard: "#16072b",
          purple: "#6b21a8",
          purpleLight: "#a855f7",
          gold: "#d4af37",
          goldLight: "#fef08a",
          goldDark: "#997b15",
          textLight: "#f5f0ff",
          textMuted: "#b8a9d9",
          whatsapp: "#25D366",
        },
      },
      fontFamily: {
        heading: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #fef08a 0%, #d4af37 50%, #997b15 100%)",
        "purple-gradient": "linear-gradient(135deg, #1a0533 0%, #0d0221 100%)",
        "mystic-card": "linear-gradient(180deg, rgba(30, 10, 55, 0.7) 0%, rgba(13, 2, 33, 0.9) 100%)",
        "gold-glow": "radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(13, 2, 33, 0) 70%)",
        "purple-glow": "radial-gradient(circle, rgba(107, 33, 168, 0.25) 0%, rgba(13, 2, 33, 0) 70%)",
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(212, 175, 55, 0.25)",
        "gold-glow-lg": "0 0 40px rgba(212, 175, 55, 0.4)",
        "purple-glow": "0 0 30px rgba(107, 33, 168, 0.35)",
        "whatsapp-glow": "0 0 20px rgba(37, 211, 102, 0.4)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};
