'use client';
import React from 'react';
import type { BadgeProps } from './Badge.types';

const VARIANT_STYLE: Record<string, React.CSSProperties> = {
  profit:  { background:'rgba(52,211,153,0.12)',  color:'var(--profit)',  border:'1px solid rgba(52,211,153,0.25)'  },
  loss:    { background:'rgba(248,113,113,0.12)', color:'var(--loss)',    border:'1px solid rgba(248,113,113,0.25)' },
  warning: { background:'rgba(245,158,11,0.12)',  color:'var(--warning)', border:'1px solid rgba(245,158,11,0.25)'  },
  info:    { background:'rgba(96,165,250,0.12)',  color:'var(--info)',    border:'1px solid rgba(96,165,250,0.25)'  },
  brand:   { background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid var(--edge-light)' },
  violet:  { background:'rgba(167,139,250,0.12)', color:'#a78bfa',        border:'1px solid rgba(167,139,250,0.25)' },
  neutral: { background:'rgba(255,255,255,0.06)', color:'var(--text-muted)', border:'1px solid var(--border-subtle)' },
};

const DOT_COLOR: Record<string, string> = {
  profit:'var(--profit)', loss:'var(--loss)', warning:'var(--warning)',
  info:'var(--info)', brand:'var(--text-primary)', violet:'#a78bfa', neutral:'var(--text-muted)',
};

const SIZE_CLASSES: Record<string, string> = { sm:'px-2 py-0.5 text-2xs', md:'px-2.5 py-1 text-xs' };

export const Badge: React.FC<BadgeProps> = ({ label, variant='neutral', size='sm', dot=false, className='' }) => (
  <span
    className={['inline-flex items-center gap-1 font-semibold rounded-md', SIZE_CLASSES[size], className].filter(Boolean).join(' ')}
    style={VARIANT_STYLE[variant]}
  >
    {dot && <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: DOT_COLOR[variant] }} />}
    {label}
  </span>
);
export default Badge;
