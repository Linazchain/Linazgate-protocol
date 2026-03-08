// ============================================================
// SINGLE SOURCE OF TRUTH for all design tokens
// - tailwind.config.js requires() this file (CJS)
// - design-system/*.ts files re-export from this file (ESM)
// Edit values HERE only — never in the TS files or tailwind.config.js
// ============================================================

const colors = {
  sage: {
    50: '#f7f9f8', 100: '#eef2f0', 200: '#d4e0d9', 300: '#bacedc',
    400: '#8fb5a3', 500: '#719c8a', 600: '#5a8171', 700: '#47675a',
    800: '#2f4d42', 900: '#1e332b',
  },
  midnight: {
    50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8',
    400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68',
    800: '#1e3a5a', 900: '#0f1d2f',
  },
  azure: {
    50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
    400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
    800: '#1e40af', 900: '#1e3a8a',
  },
  charcoal: {
    50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db',
    400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151',
    800: '#1f2937', 900: '#111827',
  },
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    error:   '#ef4444',
    info:    '#3b82f6',
    pending: '#fbbf24',
  },
  asset: {
    estate:      '#10b981',
    commodities: '#f59e0b',
    bonds:       '#3b82f6',
    equities:    '#8b5cf6',
  },
};

const gradients = {
  primary: 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)',
  card:    'linear-gradient(135deg, rgba(30, 51, 43, 0.3) 0%, rgba(15, 29, 47, 0.3) 100%)',
  accent:  'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
  sage:    'linear-gradient(135deg, #719c8a 0%, #2f4d42 100%)',
};

const borders = {
  glass:  '1px solid rgba(113, 156, 138, 0.2)',
  active: '1px solid #719c8a',
  radius: { sm: '4px', md: '8px', lg: '12px', xl: '16px', full: '9999px' },
};

const shadows = {
  sm:       '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  md:       '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg:       '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  glowSage: '0 0 20px rgba(113, 156, 138, 0.3)',
};

const glows = {
  sage:    '0 0 20px rgba(113, 156, 138, 0.3)',
  azure:   '0 0 20px rgba(59, 130, 246, 0.3)',
  emerald: '0 0 20px rgba(16, 185, 129, 0.3)',
  amber:   '0 0 20px rgba(245, 158, 11, 0.3)',
  violet:  '0 0 20px rgba(139, 92, 246, 0.3)',
};

const fontFamilies = {
  sans: "'Inter', -apple-system, sans-serif",
  mono: "'JetBrains Mono', monospace",
};

const typeScale = {
  display: { lg: '3.052rem', md: '2.441rem', sm: '1.953rem' },
  h1: '1.563rem', h2: '1.25rem', h3: '1rem', h4: '0.8rem',
  body: { lg: '1rem', md: '0.875rem', sm: '0.75rem', xs: '0.625rem' },
};

const letterSpacing = {
  tight: '-0.025em', normal: '0', wide: '0.025em', wider: '0.05em',
};

const lineHeights = {
  tight: 1.2, snug: 1.375, normal: 1.5, relaxed: 1.625,
};

const spacing = {
  0: '0px', 0.5: '4px', 1: '8px', 2: '16px',
  3: '24px', 4: '32px', 6: '48px', 8: '64px',
};

const containers = {
  mobile:  { maxWidth: '448px', padding: '16px' },
  tablet:  { maxWidth: '672px', padding: '24px' },
  desktop: { maxWidth: '896px', padding: '32px' },
};

const safeAreas = {
  top:    'env(safe-area-inset-top)',
  bottom: 'env(safe-area-inset-bottom)',
  left:   'env(safe-area-inset-left)',
  right:  'env(safe-area-inset-right)',
  minTouchTarget: '44px',
};

const breakpoints = {
  xs: '320px', sm: '375px', md: '768px', lg: '1024px', xl: '1280px',
};

const transitions = {
  instant: '0ms', fastest: '75ms', faster: '100ms',
  fast: '150ms', normal: '200ms', slow: '300ms',
  easings: {
    linear: 'linear',
    in:     'cubic-bezier(0.4, 0, 1, 1)',
    out:    'cubic-bezier(0, 0, 0.2, 1)',
    inOut:  'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
};

const pageTransitions = {
  fade: {
    initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 },
    transition: { duration: 0.3 },
  },
  slideUp: {
    initial: { y: 20, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -20, opacity: 0 },
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

module.exports = {
  colors, gradients, borders, shadows, glows,
  fontFamilies, typeScale, letterSpacing, lineHeights,
  spacing, containers, safeAreas, breakpoints,
  transitions, pageTransitions,
};

// UI surface tokens — for inline styles that can't use Tailwind classes
// (backdrop-filter, complex gradients, safe-areas)
const ui = {
  gradients: {
    appBg:      'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)',
    cardGlass:  'linear-gradient(135deg, rgba(30,51,43,0.6) 0%, rgba(15,29,47,0.7) 100%)',
    cardGlassLight: 'linear-gradient(135deg, rgba(30,51,43,0.3) 0%, rgba(15,29,47,0.3) 100%)',
  },
  surfaces: {
    nav:      'rgba(15, 29, 47, 0.95)',
    header:   'rgba(17, 24, 39, 0.92)',
    drawer:   'rgba(15, 29, 47, 0.98)',
    overlay:  'rgba(15, 29, 47, 0.97)',
  },
  borders: {
    glassSubtle: 'rgba(113, 156, 138, 0.15)',
    glass:       'rgba(113, 156, 138, 0.20)',
    glassStrong: 'rgba(113, 156, 138, 0.25)',
  },
  glowShadow: '0 0 40px rgba(113,156,138,0.08), 0 20px 40px rgba(0,0,0,0.3)',
};

// rgba helpers for component inline styles
const rgba = {
  ask:     'rgba(239,68,68,0.08)',
  bid:     'rgba(16,185,129,0.08)',
  violet:  { bg15: 'rgba(139,92,246,0.15)', glow25: 'rgba(139,92,246,0.25)' },
  azure:   { bg15: 'rgba(59,130,246,0.15)',  glow25: 'rgba(59,130,246,0.25)'  },
  emerald: { bg15: 'rgba(16,185,129,0.15)',  glow25: 'rgba(16,185,129,0.25)'  },
  amber:   { bg15: 'rgba(245,158,11,0.15)',  glow25: 'rgba(245,158,11,0.25)'  },
  sage:    { bg15: 'rgba(113,156,138,0.15)', glow25: 'rgba(113,156,138,0.25)' },
};

module.exports = Object.assign(module.exports, { ui, rgba });
