import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixeloid: ["PixeloidSans", "monospace"],
        "pixeloid-bold": ["PixeloidSansBold", "monospace"],
        "pixeloid-mono": ["PixeloidMono", "monospace"],
        ocra: ["OCRAExtended", "OCR A Extended", "OCR-A", "Courier New", "monospace"],
      },
      colors: {
        hero: {
          bg: "#0a0f0a",
          "bg-secondary": "#0d1a0d",
          green: {
            DEFAULT: "#1a3a1a",
            glow: "#2d5a2d",
            light: "#4a8c4a",
            subtle: "#0f2010",
            dark: "#122a12",
          },
          text: {
            // Explicitly defined so Tailwind generates the classes
            // (was previously only referenced as arbitrary values in some files)
            primary: "#e8e8d8",
            secondary: "#c8c8b0",
            muted: "#888877",
          },
          nav: {
            bg: "#1c2b1c",
            border: "#2a3d2a",
            hover: "#2d4a2d",
          },
          video: {
            border: "#2a3a2a",
            bg: "#111811",
            placeholder: "#1a2a1a",
          },
        },
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in-up": "fadeInUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "scale-in": "scaleIn 0.6s ease forwards",
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(ellipse at 20% 20%, rgba(45, 90, 45, 0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(30, 60, 30, 0.3) 0%, transparent 50%)",
      },
    },
  },
  plugins: [],
};

export default config;
