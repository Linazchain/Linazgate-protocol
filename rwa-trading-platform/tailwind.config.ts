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
        // Backgrounds
        page: "#050608",
        "glass-base": "rgba(20, 22, 26, 0.72)",
        "glass-card": "rgba(22, 24, 30, 0.78)",
        "lnc-bg": "rgba(22, 26, 34, 0.80)",
        "btc-bg": "rgba(26, 22, 14, 0.80)",
        "nav-bg": "rgba(6, 7, 9, 0.96)",

        // Borders
        "border-faint": "rgba(200, 210, 220, 0.06)",
        "border-mid": "rgba(200, 210, 220, 0.10)",
        "border-bright": "rgba(200, 210, 220, 0.14)",

        // Text
        "text-primary": "#d8dde4",
        "text-secondary": "#707a88",
        "text-muted": "#3a404c",

        // Icon strokes
        "icon-action": "#4a5a70",
        "icon-lnc": "#3a4a5c",
        "icon-btc": "#5a4020",
        "icon-nav-active": "#707a88",
        "icon-nav-inactive": "#3a404c",

        // Accents
        "positive": "#2a7a52",
        "positive-glow": "rgba(42, 122, 82, 0.35)",
        "positive-bg": "rgba(42, 122, 82, 0.08)",
        "positive-border": "rgba(42, 122, 82, 0.15)",
        "negative": "#6b2828",

        // Inset highlights (for glass edges)
        "highlight-strong": "rgba(220, 228, 240, 0.09)",
        "highlight-mid": "rgba(220, 228, 240, 0.07)",
        "highlight-faint": "rgba(220, 228, 240, 0.06)",
        "highlight-side": "rgba(220, 228, 240, 0.04)",
        "shadow-bottom-light": "rgba(0, 0, 0, 0.20)",
        "shadow-bottom-mid": "rgba(0, 0, 0, 0.25)",

        // Outer shadows
        "shadow-phone": "rgba(0, 0, 0, 0.80)",
        "shadow-card": "rgba(0, 0, 0, 0.50)",
        "shadow-nav": "rgba(0, 0, 0, 0.40)",
        "shadow-element": "rgba(0, 0, 0, 0.30)",
        "shadow-icon": "rgba(0, 0, 0, 0.25)",

        // Radial glows (will be used in CSS)
      },
      // ... (keep your existing spacing, fontSize, etc. – they are unchanged)
      spacing: { /* ... your existing scale ... */ },
      fontSize: { /* ... your existing scale ... */ },
      lineHeight: { /* ... */ },
      letterSpacing: { /* ... */ },
      fontFamily: { /* ... */ },
      backgroundImage: {
        // Keep gradients if you need them, or replace with new ones
        'gradient-primary': 'linear-gradient(160deg, #1e2228 0%, #0e1014 50%, #0a0c10 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
