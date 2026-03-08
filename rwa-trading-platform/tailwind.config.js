const { colors, glows, transitions } = require('./design-system/tailwind-tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './design-system/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors,
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '0.5': '4px', '1.5': '12px', '2.5': '20px', '3.5': '28px',
      },
      boxShadow: {
        'glow-sage':    glows.sage,
        'glow-azure':   glows.azure,
        'glow-emerald': glows.emerald,
        'glow-amber':   glows.amber,
        'glow-violet':  glows.violet,
      },
      animation: {
        'fade-in':  `fade-in ${transitions.slow} ${transitions.easings.out}`,
        'slide-up': `slide-in-up ${transitions.slow} ${transitions.easings.out}`,
        'shimmer':  'shimmer 2s infinite linear',
      },
      keyframes: {
        'fade-in':     { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-in-up': {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to:   { transform: 'translateY(0)',    opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
