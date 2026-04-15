import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        hb: {
          black: "#060606",
          panel: "#0d0d0d",
          red: "#d91818",
          redSoft: "#ff4d4d"
        }
      },
      boxShadow: {
        glow: "0 0 60px rgba(217, 24, 24, 0.22)"
      }
    }
  },
  plugins: [],
} satisfies Config;
