import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#17345C",
          dark: "#0F2442",
          light: "#22487A",
        },
        teal: {
          medical: "#159B95",
          deep: "#116E70",
          soft: "#1CB2AB",
        },
        ice: "#EDF5FA",
        "soft-grey": "#F3F6F8",
        slate: {
          dark: "#263746",
          muted: "#4F6476",
        },
        mint: "#E7F4F1",
      },
      fontFamily: {
        heading: ["var(--font-plus-jakarta-sans)", "system-ui", "sans-serif"],
        secondary: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(23, 52, 92, 0.08)",
        card: "0 4px 20px -4px rgba(23, 52, 92, 0.07)",
        elevated: "0 20px 50px -15px rgba(23, 52, 92, 0.14)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
