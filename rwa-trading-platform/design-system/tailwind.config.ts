import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "../ui/**/*.{js,ts,jsx,tsx,mdx}",
    "../app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // SECTION 2: COLORS (Sage, Midnight, Azure, Charcoal)
      colors: {
        sage: {
          50: '#f7f9f8',
          100: '#eef2f0',
          200: '#d4e0d9',
          300: '#bacedc',
          400: '#8fb5a3',
          500: '#719c8a',
          600: '#5a8171',
          700: '#47675a',
          800: '#2f4d42',
          900: '#1e332b',
        },
        midnight: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#1e3a5a',
          900: '#0f1d2f',
        },
        azure: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        charcoal: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      // SECTION 3: TYPOGRAPHY
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['JetBrains Mono', '"SF Mono"', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        // Display sizes (modular scale 1.25)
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
        // Special (no fontStyle or textTransform here – use utility classes instead)
        'caption': ['0.875rem', { lineHeight: '1.5' }],
        'overline': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.1em' }],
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
      // SECTION 4: SPACING (8px base)
      spacing: {
        '0.5': '4px',
        '1.5': '12px',
        '2.5': '20px',
        '3.5': '28px',
        '4.5': '36px',
        '5.5': '44px',
        '6.5': '52px',
        '7.5': '60px',
        '8.5': '68px',
        '9.5': '76px',
        '10': '80px',
        '11': '88px',
        '12': '96px',
        '14': '112px',
        '16': '128px',
        '20': '160px',
        '24': '192px',
      },
      // SECTION 9: SHADOWS
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'inner-sm': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)',
        'inner-md': 'inset 0 4px 6px 0 rgba(0, 0, 0, 0.1)',
        'glow-sage': '0 0 20px rgba(113, 156, 138, 0.3)',
        'glow-azure': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-amber': '0 0 20px rgba(245, 158, 11, 0.3)',
        'glow-violet': '0 0 20px rgba(139, 92, 246, 0.3)',
      },
      // SECTION 11: BREAKPOINTS
      screens: {
        'xs': '320px',
        'sm': '375px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      // SECTION 14: ADDITIONAL UTILITIES
      borderRadius: {
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
export default config;
