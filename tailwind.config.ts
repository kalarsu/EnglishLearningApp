import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dafu: {
          background: "#f6efe6",
          paper: "#fffaf4",
          cream: "#f9f1e7",
          ink: "#4d4036",
          muted: "#7b695d",
          accent: "#d89b6b",
          accentSoft: "#ebc8a8",
          line: "#eadccf",
          blush: "#f3e1d1"
        }
      },
      boxShadow: {
        card: "0 18px 40px rgba(108, 85, 63, 0.08)",
        soft: "0 10px 30px rgba(108, 85, 63, 0.06)"
      },
      borderRadius: {
        xl2: "1.5rem"
      },
      fontFamily: {
        sans: ["Trebuchet MS", "Avenir Next", "Segoe UI", "sans-serif"]
      }
    },
  },
  plugins: [],
};

export default config;
