'use client';
import React from 'react';

export interface SpinnerProps { size?: 'xs'|'sm'|'md'|'lg'; }

const SIZE: Record<string, string> = { xs:'w-3 h-3', sm:'w-4 h-4', md:'w-6 h-6', lg:'w-8 h-8' };

export const Spinner: React.FC<SpinnerProps> = ({ size='md' }) => (
  <span
    className={['block rounded-full border-2 border-t-transparent animate-spin flex-shrink-0', SIZE[size]].join(' ')}
    style={{ borderColor:'rgba(255,255,255,0.15)', borderTopColor:'var(--text-primary)' }}
    role="status" aria-label="Loading"
  />
);
export default Spinner;
