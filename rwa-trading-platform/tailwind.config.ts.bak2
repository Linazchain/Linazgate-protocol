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
        // Sage (accent green-gray) - keep for highlights, but darker
        sage: {
          50: "#eef2f0",
          100: "#d4e0d9",
          200: "#bacedc",
          300: "#8fb5a3",
          400: "#719c8a",
          500: "#5a8171",
          600: "#47675a",
          700: "#2f4d42",
          800: "#1e332b",
          900: "#0f1f1a", // darker base
        },
        // Midnight (primary dark background)
        midnight: {
          50: "#334e68",
          100: "#2a4055",
          200: "#1f3345",
          300: "#172a3a",
          400: "#0f1f2f",
          500: "#0a1825",
          600: "#07121d",
          700: "#040d16",
          800: "#020810",
          900: "#00050a", // almost black
        },
        // Azure (accent blue) - keep bright for CTAs
        azure: {
          50: "#dbeafe",
          100: "#bfdbfe",
          200: "#93c5fd",
          300: "#60a5fa",
          400: "#3b82f6",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af",
          800: "#1e3a8a",
          900: "#172554",
        },
        // Charcoal (neutral grays) - darker
        charcoal: {
          50: "#d1d5db",
          100: "#9ca3af",
          200: "#6b7280",
          300: "#4b5563",
          400: "#374151",
          500: "#1f2937",
          600: "#111827",
          700: "#0b0f17",
          800: "#06080f",
          900: "#030407",
        },
        // Status colors remain the same but backgrounds more transparent
        success: {
          DEFAULT: "#10b981",
          bg: "rgba(16, 185, 129, 0.05)",
          border: "rgba(16, 185, 129, 0.2)",
        },
        warning: {
          DEFAULT: "#f59e0b",
          bg: "rgba(245, 158, 11, 0.05)",
          border: "rgba(245, 158, 11, 0.2)",
        },
        error: {
          DEFAULT: "#ef4444",
          bg: "rgba(239, 68, 68, 0.05)",
          border: "rgba(239, 68, 68, 0.2)",
        },
        info: {
          DEFAULT: "#3b82f6",
          bg: "rgba(59, 130, 246, 0.05)",
          border: "rgba(59, 130, 246, 0.2)",
        },
        pending: {
          DEFAULT: "#fbbf24",
          bg: "rgba(251, 191, 36, 0.05)",
        },
        // Asset category colors remain for reference
        asset: {
          realestate: "#10b981",
          commodities: "#f59e0b",
          bonds: "#3b82f6",
          equities: "#8b5cf6",
          other: "#6b7280",
        },
      },
      // ... rest of config (spacing, fontSize, etc.) unchanged
      spacing: { /* ... */ },
      fontSize: { /* ... */ },
      lineHeight: { /* ... */ },
      letterSpacing: { /* ... */ },
      fontFamily: { /* ... */ },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00050a 0%, #020810 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(15, 31, 47, 0.4) 0%, rgba(2, 8, 16, 0.4) 100%)',
        'gradient-accent': 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
        'gradient-sage': 'linear-gradient(135deg, #2f4d42 0%, #0f1f1a 100%)',
        'gradient-success': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'gradient-warning': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
