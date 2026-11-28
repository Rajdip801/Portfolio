import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        obsidian: "#05070B",
        surface: "rgba(255, 255, 255, 0.025)",
        surfaceBorder: "rgba(255, 255, 255, 0.08)",
        cyberCyan: "#06B6D4",
        electricViolet: "#8B5CF6",
        mintEmerald: "#10B981",
      },
    },
  },
  plugins: [],
};

export default config;
