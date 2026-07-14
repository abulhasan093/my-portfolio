import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A1F3D",
          light: "#12305C",
        },
        steel: "#3B6491",
        sky: "#7FB3E8",
        canvas: "#F5F7FA",
        ink: "#2B3440",
        muted: "#5B6672",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        display: ["'Manrope Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(10, 31, 61, 0.06), 0 6px 20px rgba(10, 31, 61, 0.06)",
        lift: "0 4px 8px rgba(10, 31, 61, 0.08), 0 14px 36px rgba(10, 31, 61, 0.12)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
export default config;
