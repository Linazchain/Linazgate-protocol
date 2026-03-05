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
        // Sage (primary green-gray)
        sage: {
          50: "#f7f9f8",
          100: "#eef2f0",
          200: "#d4e0d9",
          300: "#bacedc",
          400: "#8fb5a3",
          500: "#719c8a",
          600: "#5a8171",
          700: "#47675a",
          800: "#2f4d42",
          900: "#1e332b",
        },
        // Midnight (blue-gray neutrals)
        midnight: {
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#bcccdc",
          300: "#9fb3c8",
          400: "#829ab1",
          500: "#627d98",
          600: "#486581",
          700: "#334e68",
          800: "#1e3a5a",
          900: "#0f1d2f",
        },
        // Azure (accent blue)
        azure: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        // Charcoal (base gray)
        charcoal: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
        // Status colors
        success: {
          DEFAULT: "#10b981",
          bg: "rgba(16, 185, 129, 0.1)",
          border: "rgba(16, 185, 129, 0.3)",
        },
        warning: {
          DEFAULT: "#f59e0b",
          bg: "rgba(245, 158, 11, 0.1)",
          border: "rgba(245, 158, 11, 0.3)",
        },
        error: {
          DEFAULT: "#ef4444",
          bg: "rgba(239, 68, 68, 0.1)",
          border: "rgba(239, 68, 68, 0.3)",
        },
        info: {
          DEFAULT: "#3b82f6",
          bg: "rgba(59, 130, 246, 0.1)",
          border: "rgba(59, 130, 246, 0.3)",
        },
        pending: {
          DEFAULT: "#fbbf24",
          bg: "rgba(251, 191, 36, 0.1)",
        },
        // Asset categories
        asset: {
          realestate: "#10b981",
          commodities: "#f59e0b",
          bonds: "#3b82f6",
          equities: "#8b5cf6",
          other: "#6b7280",
        },
      },
      spacing: {
        '0.5': '4px',
        '1': '8px',
        '1.5': '12px',
        '2': '16px',
        '2.5': '20px',
        '3': '24px',
        '3.5': '28px',
        '4': '32px',
        '5': '40px',
        '6': '48px',
        '7': '56px',
        '8': '64px',
        '9': '72px',
        '10': '80px',
        '12': '96px',
        '14': '112px',
        '16': '128px',
        '20': '160px',
        '24': '192px',
      },
      fontSize: {
        // Display sizes
        'display-lg': ['3.052rem', { lineHeight: '1.2' }], // 48.83px
        'display-md': ['2.441rem', { lineHeight: '1.2' }], // 39.06px
        'display-sm': ['1.953rem', { lineHeight: '1.2' }], // 31.25px
        // Headings
        'h1': ['1.563rem', { lineHeight: '1.2' }], // 25px
        'h2': ['1.25rem', { lineHeight: '1.2' }],   // 20px
        'h3': ['1rem', { lineHeight: '1.2' }],      // 16px
        'h4': ['0.8rem', { lineHeight: '1.2' }],    // 12.8px
        // Body
        'body-lg': ['1rem', { lineHeight: '1.5' }],     // 16px
        'body-md': ['0.875rem', { lineHeight: '1.5' }], // 14px
        'body-sm': ['0.75rem', { lineHeight: '1.5' }],  // 12px
        'body-xs': ['0.625rem', { lineHeight: '1.5' }], // 10px
        // Special
        'caption': ['0.875rem', { lineHeight: '1.5', fontStyle: 'italic' }],
        'overline': ['0.75rem', { lineHeight: '1.5', textTransform: 'uppercase', letterSpacing: '0.1em' }],
      },
      lineHeight: {
        'tight': '1.2',
        'snug': '1.375',
        'normal': '1.5',
        'relaxed': '1.625',
        'loose': '2',
      },
      letterSpacing: {
        'tight': '-0.025em',
        'normal': '0',
        'wide': '0.025em',
        'wider': '0.05em',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', 'Monaco', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(30, 51, 43, 0.3) 0%, rgba(15, 29, 47, 0.3) 100%)',
        'gradient-accent': 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
        'gradient-sage': 'linear-gradient(135deg, #719c8a 0%, #2f4d42 100%)',
        'gradient-success': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        'gradient-warning': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
