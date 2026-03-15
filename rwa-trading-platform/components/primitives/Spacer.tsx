'use client';
/**
 * Spacer — Explicit whitespace primitive
 *
 * Replaces scattered margin/padding utilities on containers.
 * Makes layout intent explicit and searchable.
 *
 * Usage:
 *   <Spacer size="4" />          → 16px vertical gap
 *   <Spacer size="4" axis="x" /> → 16px horizontal gap
 *   <Spacer flex />              → fills remaining space (flex: 1)
 */
import React from 'react';

const SIZE_MAP: Record<string, string> = {
  '0':   '0px',  '0.5': '2px',  '1': '4px',   '1.5': '6px',
  '2':   '8px',  '2.5': '10px', '3': '12px',  '3.5': '14px',
  '4':   '16px', '5':   '20px', '6': '24px',  '7':   '28px',
  '8':   '32px', '9':   '36px', '10':'40px',  '12':  '48px',
  '14':  '56px', '16':  '64px', '20':'80px',
};

export interface SpacerProps {
  size?:  string;                    // token key: "4" = 16px
  axis?:  'y' | 'x';                // default: 'y'
  flex?:  boolean;                   // flex: 1 to fill space
}

export const Spacer: React.FC<SpacerProps> = ({
  size = '4',
  axis = 'y',
  flex = false,
}) => {
  if (flex) {
    return <span style={{ flex: 1, display: 'block' }} aria-hidden />;
  }

  const px = SIZE_MAP[size] ?? size;
  const style: React.CSSProperties =
    axis === 'x'
      ? { display: 'inline-block', width: px, flexShrink: 0 }
      : { display: 'block',        height: px, flexShrink: 0 };

  return <span style={style} aria-hidden />;
};

export default Spacer;
