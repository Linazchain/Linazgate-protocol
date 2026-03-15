'use client';
import React, { useId } from 'react';
import { Text } from '@/components/primitives';

export interface ToggleProps {
  checked: boolean; onChange: (v: boolean) => void;
  label?: string; hint?: string; disabled?: boolean; size?: 'sm'|'md';
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, hint, disabled=false, size='md' }) => {
  const id = useId();
  const sm = size === 'sm';
  return (
    <div className="flex items-center justify-between gap-3">
      {(label || hint) && (
        <div className="flex flex-col gap-0.5 flex-1">
          {label && <label htmlFor={id}><Text variant="smallMedium" color="primary">{label}</Text></label>}
          {hint  && <Text variant="caption" color="tertiary">{hint}</Text>}
        </div>
      )}
      <button
        id={id} role="switch" aria-checked={checked} disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={['relative flex-shrink-0 rounded-full transition-all duration-200', sm?'w-9 h-5':'w-11 h-6', disabled?'opacity-40 cursor-not-allowed':'cursor-pointer'].join(' ')}
        style={{
          background:   checked ? 'var(--text-primary)'       : 'rgba(255,255,255,0.10)',
          border:       '1px solid',
          borderColor:  checked ? 'rgba(255,255,255,0.60)'    : 'rgba(255,255,255,0.18)',
        }}
      >
        <span
          className={['absolute top-0.5 rounded-full transition-transform duration-200', sm?'w-3.5 h-3.5':'w-[18px] h-[18px]'].join(' ')}
          style={{
            left:      sm ? '2px' : '3px',
            background: checked ? 'var(--bg-base)' : 'var(--text-muted)',
            transform:  checked ? `translateX(${sm?'16px':'20px'})` : 'translateX(0)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
          }}
        />
      </button>
    </div>
  );
};
export default Toggle;
