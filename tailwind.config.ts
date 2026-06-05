import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#131313",
        "surface-dim": "#0e0e0e",
        "surface-low": "#1c1b1b",
        "surface-card": "#201f1f",
        "surface-high": "#2a2a2a",
        "on-surface": "#e5e2e1",
        "on-muted": "#c2c6d8",
        outline: "#8c90a1",
        primary: "#b0c6ff",
        "primary-hot": "#568dff",
        secondary: "#dfb7ff",
        "secondary-hot": "#9d05ff",
        tertiary: "#ffb59e",
        "tertiary-hot": "#ff571a"
      },
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        geist: ["var(--font-geist)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(86, 141, 255, 0.24)",
        "glow-warm": "0 0 36px rgba(255, 181, 158, 0.18)"
      },
      backgroundImage: {
        "electric-flow": "linear-gradient(135deg, #568dff 0%, #9d05ff 62%, #ff571a 130%)",
        "soft-glass": "linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03))"
      }
    }
  },
  plugins: [require("@tailwindcss/forms")]
};

export default config;
