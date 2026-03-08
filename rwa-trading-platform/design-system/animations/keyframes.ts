// Keyframes are defined in tailwind.config.js (Tailwind-managed)
// and in app/globals.css. This file documents them for reference.
export const keyframeNames = {
  fadeIn:   'fade-in',
  slideUp:  'slide-in-up',
  shimmer:  'shimmer',
} as const;
export type KeyframeNames = typeof keyframeNames;
