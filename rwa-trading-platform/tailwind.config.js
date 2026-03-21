/** @type {import('tailwindcss').Config} */
const tokens = require('./design-system/tailwind-tokens');

module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  safelist: [
    // Text colors used by Text component
    'text-neutral-50', 'text-neutral-400', 'text-neutral-950',
    'text-midnight-500',
    'text-profit', 'text-loss', 'text-warning', 'text-info',
    // Font sizes
    'text-2xs', 'text-xs', 'text-sm', 'text-base', 'text-md', 'text-lg', 'text-xl', 'text-2xl',
    // Animations
    'animate-fade-in', 'animate-fade-up', 'animate-fade-down', 'animate-slide-up', 'animate-scale-in',
    // Shimmer
    'shimmer',
    // Active/hover states
    { pattern: /^(active|hover):bg-white\/\d+$/ },
    { pattern: /^bg-white\/\d+$/ },
  ],
  theme: {
    extend: {
      colors:                   tokens.colors,
      fontFamily:               tokens.fontFamily,
      fontSize:                 tokens.fontSize,
      spacing:                  tokens.spacing,
      borderRadius:             tokens.borderRadius,
      boxShadow:                tokens.boxShadow,
      transitionDuration:       tokens.transitionDuration,
      transitionTimingFunction: tokens.transitionTimingFunction,
      zIndex:                   tokens.zIndex,
    },
  },
  plugins: [],
};
