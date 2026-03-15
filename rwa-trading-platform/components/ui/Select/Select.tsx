'use client';
import React, { useState, useId } from 'react';
import { IconChevronDown, IconCheck } from '@tabler/icons-react';
import { Text } from '@/components/primitives';

export interface SelectOption<T extends string = string> {
  value: T; label: string; icon?: React.ReactNode; hint?: string;
}
export interface SelectProps<T extends string = string> {
  options: SelectOption<T>[]; value: T; onChange: (v: T) => void;
  label?: string; placeholder?: string; disabled?: boolean; className?: string;
}

export function Select<T extends string = string>({
  options, value, onChange, label, placeholder = 'Select…', disabled = false, className = '',
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const id  = useId();
  const sel = options.find(o => o.value === value);

  return (
    <div className={['relative', className].join(' ')}>
      {label && <label htmlFor={id} className="block mb-1.5"><Text variant="captionMedium" color="secondary">{label}</Text></label>}
      <button id={id} type="button" disabled={disabled}
        onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full h-11 px-4 rounded-lg transition-all duration-150"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: `1px solid ${open ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.12)'}`,
          opacity: disabled ? 0.45 : 1,
        }}
        aria-haspopup="listbox" aria-expanded={open}
      >
        <span className="flex items-center gap-2 min-w-0">
          {sel?.icon}
          <Text variant="body" color={sel ? 'primary' : 'tertiary'} truncate>
            {sel?.label ?? placeholder}
          </Text>
        </span>
        <span style={{ color: 'var(--text-muted)', transition: 'transform 0.15s', transform: open ? 'rotate(180deg)' : 'none', display:'flex' }}>
          <IconChevronDown size={16} stroke={1.75} />
        </span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-dropdown" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-1.5 z-dropdown rounded-xl overflow-hidden animate-fade-down"
            style={{ background: 'rgba(20,20,20,0.97)', backdropFilter: 'blur(20px) saturate(160%)', WebkitBackdropFilter: 'blur(20px) saturate(160%)', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 8px 32px rgba(0,0,0,0.6)' }}
            role="listbox"
          >
            {options.map(opt => (
              <button key={opt.value} onClick={() => { onChange(opt.value); setOpen(false); }}
                className="flex items-center justify-between w-full px-4 py-3 text-left transition-colors hover:bg-white/05"
                role="option" aria-selected={opt.value === value}
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {opt.icon}
                  <span className="flex flex-col min-w-0">
                    <Text variant="smallMedium" color="primary" truncate>{opt.label}</Text>
                    {opt.hint && <Text variant="caption" color="tertiary">{opt.hint}</Text>}
                  </span>
                </span>
                {opt.value === value && <span style={{ color: 'var(--text-primary)' }}><IconCheck size={16} stroke={2} /></span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
export default Select;
