import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        hospital: {
          50: "#f0fdf9",
          100: "#d7f8ef",
          200: "#aff0df",
          300: "#75e2cb",
          400: "#36cbb0",
          500: "#1baa92",
          600: "#118776",
          700: "#106c60",
          800: "#10574e",
          900: "#0e3b32", // Primary deep emerald
          950: "#06241f", // Deep slate background
        },
        ivory: {
          50: "#ffffff",
          100: "#fcfbf7",
          200: "#f7f5ee",
          300: "#eeeae0",
          400: "#ded8c7",
          500: "#c7bfa9",
        },
        gold: {
          50: "#fdfbf3",
          100: "#faf4e2",
          200: "#f3e7bd",
          300: "#ebd48f",
          400: "#dfbd5e",
          500: "#c89b3c", // Accent gold
          600: "#b07f2e",
          700: "#8c5f25",
        },
        charcoal: {
          800: "#1e2925",
          900: "#131e1b",
          950: "#0b1210",
        }
      },
      fontFamily: {
        serif: ["Lora", "Georgia", "Cambria", "serif"],
        sans: ["Plus Jakarta Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      boxShadow: {
        'subtle': '0 4px 20px -2px rgba(14, 59, 50, 0.05), 0 2px 6px -1px rgba(14, 59, 50, 0.03)',
        'elevated': '0 20px 40px -15px rgba(14, 59, 50, 0.08), 0 0 1px 1px rgba(14, 59, 50, 0.05)',
        'glow-gold': '0 0 25px rgba(200, 155, 60, 0.25)',
        'glow-emerald': '0 0 30px rgba(14, 59, 50, 0.3)',
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 0% 0%, rgba(14, 59, 50, 0.08) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(200, 155, 60, 0.06) 0px, transparent 50%)',
        'dark-mesh': 'radial-gradient(at 20% 20%, rgba(17, 135, 118, 0.15) 0px, transparent 60%), radial-gradient(at 80% 80%, rgba(200, 155, 60, 0.1) 0px, transparent 60%)',
      }
    },
  },
  plugins: [],
};
export default config;
