/**
 * LINAZ DESIGN SYSTEM — RAW TOKENS v2
 *
 * Palette: Monochromatic dark glass
 * Primary grays: Davy's Gray #555, Onyx #353839, Rich Gray #1F2022
 * Philosophy: Color is used only for status and data — never for decoration.
 *
 * Principle 8: One file change. Zero component changes.
 */

export const color = {
  // ── Core gray scale — the entire UI lives here ──────────────────────────
  gray: {
    0:    '#ffffff',
    50:   '#f0f0f0',   // Text Primary — off-white, never pure white
    100:  '#d4d4d4',
    200:  '#aaaaaa',
    300:  '#888888',
    400:  '#555555',   // Davy's Gray
    500:  '#444444',
    600:  '#353839',   // Onyx
    700:  '#2a2c2e',
    800:  '#1f2022',   // Rich Gray
    850:  '#181a1b',
    900:  '#141414',
    950:  '#0a0a0a',
  },

  // ── Status — the ONLY colors allowed in the UI ──────────────────────────
  emerald: {
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
  },
  red: {
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
  },
  amber: {
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
  },
  blue: {
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
  },
  violet: {
    400: '#a78bfa',
    500: '#8b5cf6',
    600: '#7c3aed',
  },
} as const;

export const glass = {
  // Dark glass container — the primary surface
  dark: {
    background:  'rgba(20, 20, 20, 0.65)',
    blur:        'blur(20px) saturate(160%)',
    border:      'rgba(255, 255, 255, 0.10)',
    shadow:      '0 25px 50px -12px rgba(0, 0, 0, 0.70)',
    radius:      '28px',
  },
  // Lighter glass — nested cards, inner elements
  light: {
    background:  'rgba(255, 255, 255, 0.04)',
    blur:        'blur(12px) saturate(140%)',
    border:      'rgba(255, 255, 255, 0.08)',
    shadow:      '0 8px 24px rgba(0, 0, 0, 0.40)',
    radius:      '16px',
  },
  // Inner glow — applied to child elements to simulate light
  innerGlow: 'linear-gradient(135deg, rgba(255,255,255,0.05), transparent)',
} as const;

export const space = {
  0: '0px',   0.5: '2px',  1: '4px',   1.5: '6px',
  2: '8px',   2.5: '10px', 3: '12px',  3.5: '14px',
  4: '16px',  5: '20px',   6: '24px',  7: '28px',
  8: '32px',  9: '36px',   10: '40px', 12: '48px',
  14: '56px', 16: '64px',  20: '80px',
} as const;

export const radius = {
  sm:    '6px',
  md:    '10px',
  lg:    '14px',
  xl:    '18px',
  '2xl': '22px',
  '3xl': '28px',   // matches glass.dark.radius
  full:  '9999px',
} as const;

export const fontSize = {
  '2xs': ['10px', { lineHeight: '14px', letterSpacing: '0.02em'  }],
  xs:    ['12px', { lineHeight: '16px', letterSpacing: '0.01em'  }],
  sm:    ['13px', { lineHeight: '18px', letterSpacing: '0'       }],
  base:  ['15px', { lineHeight: '22px', letterSpacing: '0'       }],
  lg:    ['17px', { lineHeight: '24px', letterSpacing: '-0.01em' }],
  xl:    ['20px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
  '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
  '3xl': ['30px', { lineHeight: '38px', letterSpacing: '-0.02em' }],
  '4xl': ['36px', { lineHeight: '44px', letterSpacing: '-0.03em' }],
  '5xl': ['48px', { lineHeight: '56px', letterSpacing: '-0.03em' }],
} as const;

export const fontWeight = {
  regular:  '400',
  medium:   '500',
  semibold: '600',
  bold:     '700',
} as const;

export const duration = {
  instant: '100ms',
  fast:    '150ms',
  normal:  '200ms',
  slow:    '300ms',
  slower:  '500ms',
} as const;

export const easing = {
  standard:   'cubic-bezier(0.4, 0, 0.2, 1)',
  decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
  accelerate: 'cubic-bezier(0.4, 0, 1, 1)',
  spring:     'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const shadow = {
  sm:   '0 2px 8px rgba(0,0,0,0.5)',
  md:   '0 8px 24px rgba(0,0,0,0.5)',
  lg:   '0 16px 40px rgba(0,0,0,0.6)',
  xl:   '0 25px 50px -12px rgba(0,0,0,0.70)',
  glow: {
    amber:   '0 0 24px rgba(245,158,11,0.40)',
    emerald: '0 0 24px rgba(16,185,129,0.35)',
    red:     '0 0 24px rgba(239,68,68,0.35)',
    white:   '0 0 24px rgba(255,255,255,0.08)',
  },
} as const;

export const zIndex = {
  base:     0,
  raised:   10,
  dropdown: 100,
  sticky:   200,
  overlay:  300,
  modal:    400,
  toast:    500,
  tooltip:  600,
} as const;
