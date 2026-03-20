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
        background: "#0A0A0B",
        surface: "#1E1E21",
        primary: {
          DEFAULT: "#8B5CF6",
          foreground: "#F8FAFC",
        },
        accent: {
          DEFAULT: "#A78BFA",
          foreground: "#F8FAFC",
        },
        muted: "#94A3B8",
        text: "#F8FAFC",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
