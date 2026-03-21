/**
 * LINAZ — Tailwind Token Bridge
 * Monochromatic dark glass palette.
 */
module.exports = {
  colors: {
    // Gray scale
    neutral: {
      0:    '#ffffff',
      50:   '#f0f0f0',
      100:  '#d4d4d4',
      200:  '#aaaaaa',
      300:  '#888888',
      400:  '#555555',
      500:  '#444444',
      600:  '#353839',
      700:  '#2a2c2e',
      800:  '#1f2022',
      850:  '#181a1b',
      900:  '#141414',
      950:  '#0a0a0a',
    },
    // midnight = same as neutral — alias used by Text component
    midnight: {
      50:   '#f0f0f0',
      100:  '#d4d4d4',
      200:  '#aaaaaa',
      300:  '#888888',
      400:  '#555555',
      500:  'rgba(255,255,255,0.40)',  // text-muted
      600:  '#353839',
      700:  '#2a2c2e',
      800:  '#1f2022',
      900:  '#141414',
      950:  '#0a0a0a',
    },
    // Status colors
    emerald: { 400:'#34d399', 500:'#10b981', 600:'#059669' },
    red:     { 400:'#f87171', 500:'#ef4444', 600:'#dc2626' },
    amber:   { 400:'#fbbf24', 500:'#f59e0b', 600:'#d97706' },
    blue:    { 400:'#60a5fa', 500:'#3b82f6', 600:'#2563eb' },
    violet:  { 400:'#a78bfa', 500:'#8b5cf6', 600:'#7c3aed' },
    // Semantic
    canvas:   '#1f2022',
    surface:  '#353839',
    elevated: '#555555',
    profit:   '#34d399',
    loss:     '#f87171',
    warning:  '#fbbf24',
    info:     '#60a5fa',
    // White alpha variants for bg-white/XX utilities
    white: '#ffffff',
  },

  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
  },

  fontSize: {
    '2xs':  ['10px', { lineHeight:'14px', letterSpacing:'0.02em',  fontWeight:'500'  }],
    'xs':   ['11px', { lineHeight:'15px', letterSpacing:'0.01em',  fontWeight:'400'  }],
    'sm':   ['12px', { lineHeight:'16px', letterSpacing:'0',        fontWeight:'400'  }],
    'base': ['13px', { lineHeight:'18px', letterSpacing:'0',        fontWeight:'400'  }],
    'md':   ['14px', { lineHeight:'20px', letterSpacing:'-0.01em', fontWeight:'400'  }],
    'lg':   ['16px', { lineHeight:'22px', letterSpacing:'-0.01em', fontWeight:'400'  }],
    'xl':   ['20px', { lineHeight:'26px', letterSpacing:'-0.02em', fontWeight:'700'  }],
    '2xl':  ['24px', { lineHeight:'30px', letterSpacing:'-0.02em', fontWeight:'700'  }],
    '3xl':  ['30px', { lineHeight:'36px', letterSpacing:'-0.03em', fontWeight:'700'  }],
    '4xl':  ['36px', { lineHeight:'42px', letterSpacing:'-0.03em', fontWeight:'700'  }],
  },

  spacing: {
    px: '1px', 0:'0', 0.5:'2px', 1:'4px', 1.5:'6px', 2:'8px', 2.5:'10px',
    3:'12px', 3.5:'14px', 4:'16px', 5:'20px', 6:'24px', 7:'28px', 8:'32px',
    9:'36px', 10:'40px', 11:'44px', 12:'48px', 14:'56px', 16:'64px',
    20:'80px', 24:'96px', 28:'112px', 32:'128px', 40:'160px', 48:'192px',
    56:'224px', 64:'256px',
  },

  borderRadius: {
    none:'0', sm:'4px', DEFAULT:'8px', md:'10px', lg:'12px',
    xl:'16px', '2xl':'20px', '3xl':'24px', '4xl':'28px', full:'9999px',
  },

  boxShadow: {
    sm:    '0 2px 8px rgba(0,0,0,0.4)',
    DEFAULT:'0 4px 16px rgba(0,0,0,0.5)',
    md:    '0 8px 24px rgba(0,0,0,0.6)',
    lg:    '0 16px 40px rgba(0,0,0,0.7)',
    xl:    '0 25px 50px rgba(0,0,0,0.8)',
    glass: '0 25px 50px -12px rgba(0,0,0,0.70)',
    none:  'none',
  },

  transitionDuration: { 75:'75ms', 100:'100ms', 150:'150ms', 200:'200ms', 300:'300ms', 500:'500ms', 700:'700ms', 1000:'1000ms' },
  transitionTimingFunction: { DEFAULT:'cubic-bezier(0.4,0,0.2,1)', linear:'linear', in:'cubic-bezier(0.4,0,1,1)', out:'cubic-bezier(0,0,0.2,1)', 'in-out':'cubic-bezier(0.4,0,0.2,1)' },
  zIndex: { 0:0, 10:10, 20:20, 30:30, 40:40, 50:50, nav:60, header:70, modal:80, toast:90, overlay:100 },
};
