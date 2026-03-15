/** @type {import('tailwindcss').Config} */
const tokens = require('./design-system/tailwind-tokens');

module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors:                    tokens.colors,
      fontFamily:                tokens.fontFamily,
      fontSize:                  tokens.fontSize,
      spacing:                   tokens.spacing,
      borderRadius:              tokens.borderRadius,
      boxShadow:                 tokens.boxShadow,
      transitionDuration:        tokens.transitionDuration,
      transitionTimingFunction:  tokens.transitionTimingFunction,
      zIndex:                    tokens.zIndex,
    },
  },
  plugins: [],
};
