'use client';
/**
 * ChangeIndicator — Displays 24h price change
 *
 * Profit is always green. Loss is always red.
 * This is a hard rule — never override with design preferences.
 *
 * Principle 2: Trust is the product. Consistent color semantics are non-negotiable.
 */
import React from 'react';

export interface ChangeIndicatorProps {
  value:    number;   // percentage change
  size?:    'sm' | 'md';
  showSign?: boolean;
}

export const ChangeIndicator: React.FC<ChangeIndicatorProps> = ({
  value, size = 'md', showSign = true,
}) => {
  const positive = value >= 0;
  const display  = `${showSign && positive ? '+' : ''}${value.toFixed(2)}%`;

  return (
    <span
      className={[
        'inline-flex items-center font-semibold rounded-md tabular',
        size === 'sm' ? 'px-1.5 py-0.5 text-2xs' : 'px-2 py-0.5 text-xs',
      ].join(' ')}
      style={{
        background: positive ? 'rgba(52,211,153,0.12)'  : 'rgba(248,113,113,0.12)',
        color:      positive ? '#34d399'                : '#f87171',
        border:     `1px solid ${positive ? 'rgba(52,211,153,0.25)' : 'rgba(248,113,113,0.25)'}`,
      }}
    >
      {display}
    </span>
  );
};

export default ChangeIndicator;
