import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightElement, fullWidth = true, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={inputId} className="block text-xs font-medium text-charcoal-400 mb-1.5 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 text-charcoal-500 pointer-events-none">{leftIcon}</div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={[
              'w-full h-13 bg-midnight-800/80 border rounded-xl text-sm text-charcoal-100',
              'placeholder:text-charcoal-600 transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-azure-500/50 focus:border-azure-500',
              'disabled:opacity-40 disabled:cursor-not-allowed',
              error ? 'border-red-500/60 focus:ring-red-500/30' : 'border-midnight-600 hover:border-midnight-500',
              leftIcon ? 'pl-10' : 'pl-4',
              rightElement ? 'pr-24' : 'pr-4',
              className,
            ].join(' ')}
            style={{ height: '52px' }}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 flex items-center gap-1">{rightElement}</div>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        {hint && !error && <p className="mt-1 text-xs text-charcoal-500">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
