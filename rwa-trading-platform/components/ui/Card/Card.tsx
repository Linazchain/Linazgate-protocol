'use client';
/**
 * Card — Content container
 *
 * Built on top of Surface primitive.
 * Adds interactive states (hoverable, pressable) that Surface does not have.
 *
 * Variants:
 *   default  → solid surface with subtle border
 *   glass    → backdrop blur card (balance card, featured content)
 *   flat     → no border, no shadow (list items, inline content)
 */
import React from 'react';
import { Surface } from '@/components/primitives';

export type CardVariant = 'default' | 'glass' | 'flat';
type PaddingKey = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type RadiusKey  = 'md' | 'lg' | 'xl' | '2xl' | '3xl';

export interface CardProps {
  children:    React.ReactNode;
  variant?:    CardVariant;
  padding?:    PaddingKey;
  radius?:     RadiusKey;
  hoverable?:  boolean;
  onClick?:    () => void;
  className?:  string;
  style?:      React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant   = 'default',
  padding   = 'md',
  radius    = 'xl',
  hoverable = false,
  onClick,
  className = '',
  style,
}) => {
  const interactive = hoverable || !!onClick;

  return (
    <Surface
      variant={variant === 'glass' ? 'glass' : variant === 'flat' ? 'transparent' : 'surface'}
      radius={radius}
      padding={padding}
      border={variant === 'default'}
      shadow={variant === 'default' ? 'sm' : undefined}
      onClick={onClick}
      className={[
        interactive ? 'cursor-pointer hover:border-sage-500/30 active:scale-[0.99]' : '',
        className,
      ].filter(Boolean).join(' ')}
      style={style}
    >
      {children}
    </Surface>
  );
};

export default Card;
