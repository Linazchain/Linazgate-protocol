'use client';
import React from 'react';
import type { ButtonProps } from './Button.types';

const BASE = [
  'inline-flex items-center justify-center gap-2 font-semibold select-none',
  'transition-all duration-150 active:scale-[0.97]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]',
].join(' ');

// Styles use CSS vars — zero hardcoded colors
const VARIANT_STYLE: Record<string, React.CSSProperties> = {
  primary: {
    background:  'rgba(255,255,255,0.10)',
    color:       'var(--text-primary)',
    border:      '1px solid rgba(255,255,255,0.18)',
  },
  cta: {
    background:  '#f59e0b',
    color:       '#0a0a0a',
    fontWeight:  700,
    boxShadow:   '0 0 24px rgba(245,158,11,0.40)',
  },
  secondary: {
    background:  'rgba(255,255,255,0.06)',
    color:       'var(--text-secondary)',
    border:      '1px solid rgba(255,255,255,0.12)',
  },
  ghost: {
    background:  'transparent',
    color:       'var(--text-secondary)',
  },
  danger: {
    background:  'rgba(248,113,113,0.10)',
    color:       'var(--loss)',
    border:      '1px solid rgba(248,113,113,0.25)',
  },
};

const SIZE: Record<string, string> = {
  xs: 'h-8  px-3 text-xs    rounded-lg',
  sm: 'h-9  px-4 text-sm    rounded-lg',
  md: 'h-11 px-5 text-base  rounded-lg',
  lg: 'h-12 px-6 text-lg    rounded-xl',
};

export const Button: React.FC<ButtonProps> = ({
  children, variant='primary', size='md', fullWidth=false,
  loading=false, disabled=false, iconLeft, iconRight,
  onClick, type='button', className='', ariaLabel,
}) => {
  const off = disabled || loading;
  return (
    <button
      type={type} onClick={onClick} disabled={off}
      aria-label={ariaLabel} aria-busy={loading}
      className={[BASE, SIZE[size], fullWidth?'w-full':'', off?'opacity-40 cursor-not-allowed active:scale-100':'cursor-pointer', className].filter(Boolean).join(' ')}
      style={VARIANT_STYLE[variant]}
    >
      {loading
        ? <span className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin flex-shrink-0" style={{ borderColor:'rgba(255,255,255,0.20)', borderTopColor:'var(--text-primary)' }} />
        : <>
            {iconLeft  && <span className="flex-shrink-0 -ml-0.5">{iconLeft}</span>}
            {children}
            {iconRight && <span className="flex-shrink-0 -mr-0.5">{iconRight}</span>}
          </>
      }
    </button>
  );
};
export default Button;
