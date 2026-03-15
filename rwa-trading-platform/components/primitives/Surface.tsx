'use client';
import React from 'react';

export type SurfaceVariant = 'base' | 'surface' | 'elevated' | 'glass' | 'glass-light' | 'transparent';

const VARIANT_STYLES: Record<SurfaceVariant, React.CSSProperties> = {
  base:        { backgroundColor: 'var(--bg-base)' },
  surface:     { backgroundColor: 'var(--bg-surface)' },
  elevated:    { backgroundColor: 'var(--bg-elevated)' },
  transparent: { backgroundColor: 'transparent' },
  glass: {
    background:           'var(--glass-bg)',
    backdropFilter:       'var(--glass-blur)',
    WebkitBackdropFilter: 'var(--glass-blur)',
    border:               '1px solid var(--glass-border)',
    boxShadow:            'var(--glass-shadow)',
  },
  'glass-light': {
    background:           'rgba(255,255,255,0.04)',
    backdropFilter:       'blur(12px) saturate(140%)',
    WebkitBackdropFilter: 'blur(12px) saturate(140%)',
    border:               '1px solid var(--border-subtle)',
    boxShadow:            '0 8px 24px rgba(0,0,0,0.40)',
  },
};

type RadiusKey  = 'none'|'sm'|'md'|'lg'|'xl'|'2xl'|'3xl'|'full';
type PaddingKey = 'none'|'xs'|'sm'|'md'|'lg'|'xl';

const RADIUS:  Record<RadiusKey,  string> = { none:'0', sm:'6px', md:'10px', lg:'14px', xl:'18px', '2xl':'22px', '3xl':'28px', full:'9999px' };
const PADDING: Record<PaddingKey, string> = { none:'0', xs:'8px', sm:'12px', md:'16px', lg:'20px', xl:'24px' };
const SHADOW:  Record<string,     string> = { none:'none', sm:'0 2px 8px rgba(0,0,0,0.5)', md:'0 8px 24px rgba(0,0,0,0.5)', lg:'0 16px 40px rgba(0,0,0,0.6)', xl:'var(--glass-shadow)' };

export interface SurfaceProps {
  variant?:   SurfaceVariant;
  radius?:    RadiusKey;
  padding?:   PaddingKey;
  border?:    boolean;
  shadow?:    'sm'|'md'|'lg'|'xl'|'none';
  children:   React.ReactNode;
  className?: string;
  style?:     React.CSSProperties;
  onClick?:   () => void;
  as?:        keyof JSX.IntrinsicElements;
}

export const Surface: React.FC<SurfaceProps> = ({
  variant='surface', radius='none', padding='none',
  border=false, shadow, children, className='', style, onClick, as='div',
}) => {
  const Tag = as as keyof JSX.IntrinsicElements;
  return (
    <Tag
      className={['transition-all duration-200', className].join(' ')}
      style={{
        ...VARIANT_STYLES[variant],
        borderRadius: RADIUS[radius],
        padding:      PADDING[padding],
        ...(border && !variant.startsWith('glass') ? { border:'1px solid var(--edge-light)' } : {}),
        ...(shadow ? { boxShadow: SHADOW[shadow] } : {}),
        ...(onClick ? { cursor:'pointer' } : {}),
        ...style,
      }}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
};
export default Surface;
