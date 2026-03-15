'use client';
/**
 * Text — Typography primitive
 *
 * Single source of truth for all text rendering in Linaz.
 *
 * Rules:
 *   - Every variant maps to an exact token from design-system/tokens.ts
 *   - Numbers are auto-detected and rendered tabular + mono
 *   - Color variants map to semantic.text tokens
 *   - Never add ad-hoc font sizes outside this component
 *
 * Principle 7: Design for the anxious user — precision in numbers builds trust.
 * Principle 6: Performance — no runtime style computation, pure class lookups.
 */
import React, { useMemo } from 'react';

// ── Variant → Tailwind classes ─────────────────────────────────────────────
const VARIANT_CLASSES = {
  display:    'text-5xl   font-bold   tracking-[-0.03em] leading-[56px]',
  heading1:   'text-4xl   font-bold   tracking-[-0.03em] leading-[44px]',
  heading2:   'text-3xl   font-bold   tracking-[-0.02em] leading-[38px]',
  heading3:   'text-2xl   font-semibold tracking-[-0.02em] leading-[32px]',
  title:      'text-xl    font-semibold tracking-[-0.01em] leading-[28px]',
  body:       'text-base  font-normal  tracking-[0]       leading-[22px]',
  bodyMedium: 'text-base  font-medium  tracking-[0]       leading-[22px]',
  bodySemi:   'text-base  font-semibold tracking-[0]      leading-[22px]',
  small:      'text-sm    font-normal  tracking-[0]       leading-[18px]',
  smallMedium:'text-sm    font-medium  tracking-[0]       leading-[18px]',
  smallSemi:  'text-sm    font-semibold tracking-[0]      leading-[18px]',
  caption:    'text-xs    font-normal  tracking-[0.01em]  leading-[16px]',
  captionMedium:'text-xs  font-medium  tracking-[0.01em]  leading-[16px]',
  micro:      'text-2xs   font-medium  tracking-[0.02em]  leading-[14px] uppercase',
} as const;

// ── Color → Tailwind/CSS classes ───────────────────────────────────────────
const COLOR_CLASSES = {
  primary:   'text-neutral-50',
  secondary: 'text-neutral-400',
  tertiary:  'text-midnight-500',
  profit:    'text-profit',
  loss:      'text-loss',
  warning:   'text-amber-400',
  link:      'text-blue-400',
  brand:     'text-sage-400',
  inverse:   'text-neutral-950',
} as const;

// ── Variant → semantic HTML element ───────────────────────────────────────
const DEFAULT_TAG: Record<keyof typeof VARIANT_CLASSES, keyof JSX.IntrinsicElements> = {
  display:      'h1',
  heading1:     'h1',
  heading2:     'h2',
  heading3:     'h3',
  title:        'h4',
  body:         'p',
  bodyMedium:   'p',
  bodySemi:     'p',
  small:        'p',
  smallMedium:  'p',
  smallSemi:    'p',
  caption:      'span',
  captionMedium:'span',
  micro:        'span',
};

// ── Number auto-detection ─────────────────────────────────────────────────
const NUMBER_PATTERN = /^[\d\s\+\-\.\,\%\$\₹\£\€\¥\/\(\)\s]*$/;

function isNumeric(children: React.ReactNode): boolean {
  if (typeof children === 'number') return true;
  if (typeof children === 'string') return NUMBER_PATTERN.test(children);
  return false;
}

// ── Component ─────────────────────────────────────────────────────────────
export type TextVariant  = keyof typeof VARIANT_CLASSES;
export type TextColor    = keyof typeof COLOR_CLASSES;

export interface TextProps {
  variant?:    TextVariant;
  color?:      TextColor;
  as?:         keyof JSX.IntrinsicElements;
  numeric?:    boolean;           // force tabular mono
  truncate?:   boolean;
  align?:      'left' | 'center' | 'right';
  children:    React.ReactNode;
  className?:  string;
  style?:      React.CSSProperties;
  id?:         string;
  'aria-label'?: string;
}

export const Text: React.FC<TextProps> = ({
  variant    = 'body',
  color      = 'primary',
  as,
  numeric,
  truncate   = false,
  align      = 'left',
  children,
  className  = '',
  style,
  id,
  ...rest
}) => {
  const Tag = (as ?? DEFAULT_TAG[variant]) as keyof JSX.IntrinsicElements;

  // Auto-detect numbers unless explicitly overridden
  const shouldBeNumeric = numeric ?? isNumeric(children);

  const classes = [
    VARIANT_CLASSES[variant],
    COLOR_CLASSES[color],
    shouldBeNumeric ? 'font-mono tabular' : '',
    truncate        ? 'truncate'          : '',
    align !== 'left' ? `text-${align}`   : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <Tag className={classes} style={style} id={id} {...rest}>
      {children}
    </Tag>
  );
};

export default Text;
