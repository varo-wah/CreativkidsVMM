import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        slate: { 950: "#211f1d", 900: "#292724", 800: "#373431", 700: "#494643", 600: "#565350", 500: "#6c6965", 300: "#d7d5d2", 200: "#e9e6e2", 100: "#f5f3ef", 50: "#fcfaf6" },
        navy: {
          950: "#211f1d",
          900: "#2a1718",
          800: "#3a2021"
        },
        electric: {
          500: "#e52027",
          600: "#c8101a"
        },
        solar: {
          400: "#78c143",
          500: "#54a52f"
        },
        sunshine: {
          400: "#ffd84d",
          500: "#f2bd21"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(237, 28, 36, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
