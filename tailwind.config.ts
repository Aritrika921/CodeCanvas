import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Mono'", "monospace"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        background: "#050810",
        surface: "#0a0f1e",
        "surface-2": "#0f1629",
        border: "#1a2040",
        cyan: {
          glow: "#00e5ff",
          DEFAULT: "#00bcd4",
          dim: "#005f6b",
        },
        purple: {
          glow: "#b44fff",
          DEFAULT: "#9c27b0",
          dim: "#4a1060",
        },
        emerald: {
          glow: "#00ff9d",
        },
        amber: {
          glow: "#ffb300",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)",
        "glow-cyan":
          "radial-gradient(ellipse at center, rgba(0,229,255,0.15) 0%, transparent 70%)",
        "glow-purple":
          "radial-gradient(ellipse at center, rgba(180,79,255,0.15) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      boxShadow: {
        "cyan-glow": "0 0 20px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.1)",
        "purple-glow": "0 0 20px rgba(180,79,255,0.4), 0 0 60px rgba(180,79,255,0.1)",
        "cyan-sm": "0 0 8px rgba(0,229,255,0.5)",
        "purple-sm": "0 0 8px rgba(180,79,255,0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "grid-scroll": "gridScroll 20s linear infinite",
        float: "float 6s ease-in-out infinite",
        "scan-line": "scanLine 3s linear infinite",
      },
      keyframes: {
        gridScroll: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 40px" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        scanLine: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
