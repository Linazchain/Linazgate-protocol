/**
 * CSS variable references for use in React inline styles.
 * Components import from here — never use raw hex values.
 *
 * Principle 8: One source of truth. Change a token, change the whole app.
 */

export const C = {
  // Backgrounds
  bgBase:     'var(--bg-base)',
  bgSurface:  'var(--bg-surface)',
  bgElevated: 'var(--bg-elevated)',

  // Glass
  glassBg:     'var(--glass-bg)',
  glassBlur:   'var(--glass-blur)',
  glassBorder: 'var(--glass-border)',
  glassShadow: 'var(--glass-shadow)',

  // Text
  textPrimary:   'var(--text-primary)',
  textSecondary: 'var(--text-secondary)',
  textMuted:     'var(--text-muted)',

  // Borders
  edgeLight: 'var(--edge-light)',

  // Status
  profit:  'var(--profit)',
  loss:    'var(--loss)',
  warning: 'var(--warning)',
  info:    'var(--info)',

  // Status backgrounds
  profitBg:  'rgba(52,211,153,0.12)',
  lossBg:    'rgba(248,113,113,0.12)',
  warningBg: 'rgba(245,158,11,0.12)',
  infoBg:    'rgba(96,165,250,0.12)',

  // Status borders
  profitBorder:  'rgba(52,211,153,0.25)',
  lossBorder:    'rgba(248,113,113,0.25)',
  warningBorder: 'rgba(245,158,11,0.25)',
  infoBorder:    'rgba(96,165,250,0.25)',

  // Interactive — mono white
  interactiveBg:       'rgba(255,255,255,0.08)',
  interactiveBgHover:  'rgba(255,255,255,0.13)',
  interactiveBgActive: 'rgba(255,255,255,0.05)',
  interactiveBorder:   'rgba(255,255,255,0.12)',
  interactiveText:     'var(--text-primary)',

  // CTA — amber, money actions only
  ctaBg:     '#f59e0b',
  ctaText:   '#0a0a0a',
  ctaShadow: '0 0 24px rgba(245,158,11,0.40)',

  // Danger
  dangerBg:     'rgba(248,113,113,0.10)',
  dangerBorder: 'rgba(248,113,113,0.25)',
  dangerText:   '#f87171',

  // Borders
  borderSubtle:  'rgba(255,255,255,0.06)',
  borderDefault: 'rgba(255,255,255,0.10)',
  borderStrong:  'rgba(255,255,255,0.18)',
  borderFocus:   'rgba(255,255,255,0.40)',

  // Category colors — data only
  category: {
    crypto:    { color: '#60a5fa', bg: 'rgba(96,165,250,0.12)'   },
    estate:    { color: '#34d399', bg: 'rgba(52,211,153,0.12)'   },
    commodity: { color: '#fbbf24', bg: 'rgba(245,158,11,0.12)'   },
    bond:      { color: '#a78bfa', bg: 'rgba(139,92,246,0.12)'   },
    equity:    { color: '#d4d4d4', bg: 'rgba(212,212,212,0.08)'  },
  },
} as const;
