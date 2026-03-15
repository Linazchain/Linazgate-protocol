/**
 * LINAZ — Tailwind Token Bridge v2
 * Monochromatic dark glass palette.
 */
module.exports = {
  colors: {
    gray: {
      0:    '#ffffff',
      50:   '#f0f0f0',
      100:  '#d4d4d4',
      200:  '#aaaaaa',
      300:  '#888888',
      400:  '#555555',  // Davy's Gray
      500:  '#444444',
      600:  '#353839',  // Onyx
      700:  '#2a2c2e',
      800:  '#1f2022',  // Rich Gray
      850:  '#181a1b',
      900:  '#141414',
      950:  '#0a0a0a',
    },
    // Status colors — the only non-gray colors
    emerald: { 400:'#34d399', 500:'#10b981', 600:'#059669' },
    red:     { 400:'#f87171', 500:'#ef4444', 600:'#dc2626' },
    amber:   { 400:'#fbbf24', 500:'#f59e0b', 600:'#d97706' },
    blue:    { 400:'#60a5fa', 500:'#3b82f6', 600:'#2563eb' },
    violet:  { 400:'#a78bfa', 500:'#8b5cf6', 600:'#7c3aed' },
    // Semantic aliases
    surface:  '#141414',
    elevated: '#1f2022',
    canvas:   '#050505',
    profit:   '#34d399',
    loss:     '#f87171',
  },

  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['JetBrains Mono', 'SF Mono', 'Consolas', 'monospace'],
  },

  fontSize: {
    '2xs': ['10px', { lineHeight:'14px', letterSpacing:'0.02em'  }],
    xs:    ['12px', { lineHeight:'16px', letterSpacing:'0.01em'  }],
    sm:    ['13px', { lineHeight:'18px', letterSpacing:'0'       }],
    base:  ['15px', { lineHeight:'22px', letterSpacing:'0'       }],
    lg:    ['17px', { lineHeight:'24px', letterSpacing:'-0.01em' }],
    xl:    ['20px', { lineHeight:'28px', letterSpacing:'-0.01em' }],
    '2xl': ['24px', { lineHeight:'32px', letterSpacing:'-0.02em' }],
    '3xl': ['30px', { lineHeight:'38px', letterSpacing:'-0.02em' }],
    '4xl': ['36px', { lineHeight:'44px', letterSpacing:'-0.03em' }],
    '5xl': ['48px', { lineHeight:'56px', letterSpacing:'-0.03em' }],
  },

  spacing: {
    px:'1px', 0:'0px', 0.5:'2px', 1:'4px', 1.5:'6px',
    2:'8px', 2.5:'10px', 3:'12px', 3.5:'14px', 4:'16px',
    5:'20px', 6:'24px', 7:'28px', 8:'32px', 9:'36px',
    10:'40px', 11:'44px', 12:'48px', 14:'56px', 16:'64px',
    18:'72px', 20:'80px', 24:'96px',
  },

  borderRadius: {
    none:'0', sm:'6px', DEFAULT:'10px', md:'10px',
    lg:'14px', xl:'18px', '2xl':'22px', '3xl':'28px', full:'9999px',
  },

  boxShadow: {
    sm:          '0 2px 8px rgba(0,0,0,0.5)',
    DEFAULT:     '0 8px 24px rgba(0,0,0,0.5)',
    md:          '0 8px 24px rgba(0,0,0,0.5)',
    lg:          '0 16px 40px rgba(0,0,0,0.6)',
    xl:          '0 25px 50px -12px rgba(0,0,0,0.70)',
    'glow-amber':'0 0 24px rgba(245,158,11,0.40)',
    'glow-white':'0 0 24px rgba(255,255,255,0.08)',
    none:        'none',
  },

  transitionDuration: {
    instant:'100ms', fast:'150ms', DEFAULT:'200ms',
    normal:'200ms', slow:'300ms', slower:'500ms',
  },

  transitionTimingFunction: {
    DEFAULT:    'cubic-bezier(0.4, 0, 0.2, 1)',
    standard:   'cubic-bezier(0.4, 0, 0.2, 1)',
    decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
    spring:     'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },

  zIndex: {
    0:'0', 10:'10', 20:'20', 30:'30', 40:'40', 50:'50',
    dropdown:'100', sticky:'200', overlay:'300',
    modal:'400', toast:'500', tooltip:'600',
  },
};
