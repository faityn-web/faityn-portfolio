import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe8ff",
          200: "#b7d1ff",
          300: "#87afff",
          400: "#5788ff",
          500: "#235dff",
          600: "#0d45e6",
          700: "#0935b4",
          800: "#062786",
          900: "#031957",
        },
        surface: {
          DEFAULT: "rgba(255, 255, 255, 0.06)",
          soft: "rgba(255, 255, 255, 0.04)",
          muted: "rgba(255, 255, 255, 0.02)",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 10px 30px rgba(0,0,0,0.35)",
        soft: "0 20px 50px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(circle at center, var(--tw-gradient-stops))",
        "grid-lines":
          "linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shine: "shine 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
