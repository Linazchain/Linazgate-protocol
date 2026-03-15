'use client';
import React, { useState, useId } from 'react';
import { Text } from '@/components/primitives';

export interface InputProps {
  value: string; onChange: (v: string) => void;
  label?: string; placeholder?: string;
  type?: 'text'|'number'|'email'|'password'|'search'|'tel';
  prefix?: React.ReactNode; suffix?: React.ReactNode;
  error?: string; hint?: string;
  disabled?: boolean; readOnly?: boolean; autoFocus?: boolean; maxLength?: number;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  value, onChange, label, placeholder, type='text',
  prefix, suffix, error, hint, disabled=false,
  readOnly=false, autoFocus=false, maxLength, className='',
}) => {
  const [focused, setFocused] = useState(false);
  const id = useId();
  return (
    <div className={['flex flex-col gap-1.5', className].join(' ')}>
      {label && <label htmlFor={id}><Text variant="captionMedium" color="secondary">{label}</Text></label>}
      <div
        className="flex items-center gap-2 h-11 px-4 rounded-lg transition-all duration-150"
        style={{
          background:  'rgba(255,255,255,0.05)',
          border:      '1px solid',
          borderColor:  error   ? 'rgba(248,113,113,0.60)'
                       : focused ? 'rgba(255,255,255,0.35)'
                       :           'rgba(255,255,255,0.12)',
          boxShadow:   focused && !error ? '0 0 0 3px rgba(255,255,255,0.06)'
                       : error && focused ? '0 0 0 3px rgba(248,113,113,0.12)'
                       : 'none',
          opacity: disabled ? 0.45 : 1,
        }}
      >
        {prefix && <span className="flex-shrink-0" style={{ color:'var(--text-muted)' }}>{prefix}</span>}
        <input
          id={id} type={type} value={value} placeholder={placeholder}
          disabled={disabled} readOnly={readOnly} autoFocus={autoFocus} maxLength={maxLength}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 bg-transparent text-base outline-none min-w-0"
          style={{ color:'var(--text-primary)', fontFamily:'inherit' }}
          aria-invalid={!!error}
        />
        {suffix && <span className="flex-shrink-0">{suffix}</span>}
      </div>
      {error && <Text variant="caption" color="loss">{error}</Text>}
      {hint && !error && <Text variant="caption" color="tertiary">{hint}</Text>}
    </div>
  );
};
export default Input;
