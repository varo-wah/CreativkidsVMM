import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#1b1112",
          900: "#2a1718",
          800: "#3a2021"
        },
        electric: {
          500: "#ed1c24",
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
