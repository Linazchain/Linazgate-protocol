import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, description, disabled, size = 'md' }) => {
  const track = size === 'sm' ? 'w-8 h-4' : 'w-11 h-6';
  const thumb = size === 'sm' ? 'w-3 h-3 top-0.5' : 'w-5 h-5 top-0.5';
  const translate = size === 'sm' ? 'translate-x-4' : 'translate-x-5';

  return (
    <label className={`flex items-start gap-3 ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input type="checkbox" className="sr-only" checked={checked} onChange={e => !disabled && onChange(e.target.checked)} />
        <div className={[
          track, 'rounded-full transition-all duration-200',
          checked ? 'bg-sage-500 shadow-glow-sage' : 'bg-midnight-600',
        ].join(' ')} />
        <div className={[
          thumb, 'absolute left-0.5 bg-white rounded-full shadow transition-transform duration-200',
          checked ? translate : 'translate-x-0',
        ].join(' ')} />
      </div>
      {(label || description) && (
        <div>
          {label && <p className="text-sm font-medium text-charcoal-100">{label}</p>}
          {description && <p className="text-xs text-charcoal-500 mt-0.5">{description}</p>}
        </div>
      )}
    </label>
  );
};
export default Toggle;
