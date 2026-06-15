import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#061122",
          900: "#0a1930",
          800: "#10233f"
        },
        electric: {
          500: "#12b8ff",
          600: "#0094d8"
        },
        solar: {
          400: "#f6c34a",
          500: "#edae1f"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(18, 184, 255, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
