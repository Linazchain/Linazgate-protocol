import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption { value: string; label: string; }

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  fullWidth?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label, options, value, onChange, placeholder = 'Select...', error, fullWidth = true, className = '',
}) => (
  <div className={fullWidth ? 'w-full' : ''}>
    {label && (
      <label className="block text-xs font-medium text-charcoal-400 mb-1.5 uppercase tracking-wider">{label}</label>
    )}
    <div className="relative">
      <select
        value={value || ''}
        onChange={e => onChange?.(e.target.value)}
        className={[
          'w-full appearance-none bg-midnight-800/80 border rounded-xl px-4 pr-10 text-sm text-charcoal-100',
          'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-azure-500/50 focus:border-azure-500',
          error ? 'border-red-500/60' : 'border-midnight-600 hover:border-midnight-500',
          className,
        ].join(' ')}
        style={{ height: '52px' }}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-500 pointer-events-none" />
    </div>
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
);
export default Select;
