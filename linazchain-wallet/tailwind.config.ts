import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f7f9f8", 100: "#eef2f0", 200: "#d4e0d9", 300: "#bacedc",
          400: "#8fb5a3", 500: "#719c8a", 600: "#5a8171", 700: "#47675a",
          800: "#2f4d42", 900: "#1e332b",
        },
        midnight: {
          700: "#334e68", 800: "#1e3a5a", 900: "#0f1d2f",
        },
        azure: {
          400: "#60a5fa", 500: "#3b82f6", 600: "#2563eb", 700: "#1d4ed8",
        },
        charcoal: {
          800: "#1f2937", 900: "#111827",
        }
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)',
        'sage-gradient': 'linear-gradient(135deg, #719c8a 0%, #2f4d42 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
