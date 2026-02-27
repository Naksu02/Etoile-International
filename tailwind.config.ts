import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f0f0f",
        foreground: "#f5f5f5",
        muted: {
          DEFAULT: "#181818",
          foreground: "#a3a3a3"
        },
        accent: {
          DEFAULT: "#bda27a",
          foreground: "#111111"
        },
        border: "#272727",
        card: {
          DEFAULT: "#121212",
          foreground: "#f5f5f5"
        },
        input: "#1f1f1f",
        ring: "#bda27a"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "soft-gold":
          "0 18px 45px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(189, 162, 122, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;

