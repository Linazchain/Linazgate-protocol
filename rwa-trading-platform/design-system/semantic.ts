/**
 * LINAZ DESIGN SYSTEM — SEMANTIC TOKENS v2
 *
 * Maps raw tokens to meaning.
 * Pure monochromatic — color only for status signals.
 */
import { color, glass, shadow } from './tokens';

export const semantic = {
  background: {
    canvas:      'radial-gradient(circle at top left, #1a2030, #050505)',
    base:        '#0a0a0a',
    surface:     '#141414',
    elevated:    '#1f2022',   // Rich Gray
    glass:       glass.dark,
    glassLight:  glass.light,
    innerGlow:   glass.innerGlow,
  },

  border: {
    subtle:  'rgba(255, 255, 255, 0.06)',
    default: 'rgba(255, 255, 255, 0.10)',  // Edge Light spec
    strong:  'rgba(255, 255, 255, 0.18)',
    focus:   'rgba(255, 255, 255, 0.40)',
  },

  text: {
    primary:   '#f0f0f0',                  // Text Primary spec — off-white
    secondary: 'rgba(255, 255, 255, 0.60)',
    tertiary:  'rgba(255, 255, 255, 0.40)', // Text Muted spec
    inverse:   '#0a0a0a',
    link:      color.blue[400],
  },

  // Brand accent — restrained white/light
  brand: {
    primary: 'rgba(255, 255, 255, 0.85)',
    muted:   'rgba(255, 255, 255, 0.08)',
  },

  // Status — unchanged, these are non-negotiable
  status: {
    profit:  { text: color.emerald[400], bg: 'rgba(52,211,153,0.12)',  border: 'rgba(52,211,153,0.25)'  },
    loss:    { text: color.red[400],     bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.25)' },
    warning: { text: color.amber[400],   bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.25)'  },
    info:    { text: color.blue[400],    bg: 'rgba(96,165,250,0.12)',  border: 'rgba(96,165,250,0.25)'  },
  },

  // Interactive states — mono
  interactive: {
    primary: {
      bg:           'rgba(255, 255, 255, 0.10)',
      bgHover:      'rgba(255, 255, 255, 0.15)',
      bgActive:     'rgba(255, 255, 255, 0.07)',
      text:         '#f0f0f0',
      border:       'rgba(255, 255, 255, 0.18)',
    },
    cta: {
      // Amber — money actions only
      bg:           color.amber[500],
      bgHover:      color.amber[400],
      bgActive:     color.amber[600],
      text:         '#0a0a0a',
      shadow:       shadow.glow.amber,
    },
    ghost: {
      bg:           'transparent',
      bgHover:      'rgba(255, 255, 255, 0.06)',
      text:         'rgba(255, 255, 255, 0.60)',
    },
    danger: {
      bg:           'rgba(248,113,113,0.10)',
      bgHover:      'rgba(248,113,113,0.18)',
      text:         color.red[400],
      border:       'rgba(248,113,113,0.25)',
    },
  },

  // Asset category accent colors — only color allowed in data
  category: {
    crypto:    { color: color.blue[400],    bg: 'rgba(96,165,250,0.12)'   },
    estate:    { color: color.emerald[400], bg: 'rgba(52,211,153,0.12)'   },
    commodity: { color: color.amber[400],   bg: 'rgba(245,158,11,0.12)'   },
    bond:      { color: color.violet[400],  bg: 'rgba(139,92,246,0.12)'   },
    equity:    { color: '#d4d4d4',          bg: 'rgba(212,212,212,0.08)'  },
  },
} as const;
