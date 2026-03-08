import React from 'react';

interface SpinnerProps { size?: 'sm' | 'md' | 'lg'; color?: string; className?: string; }

const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', color = 'text-sage-500', className = '' }) => (
  <svg
    className={`animate-spin ${sizes[size]} ${color} ${className}`}
    fill="none" viewBox="0 0 24 24"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);
export default Spinner;
