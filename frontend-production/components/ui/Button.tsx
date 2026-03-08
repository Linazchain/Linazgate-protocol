import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', children, className = '', ...props }, ref) => {
    const variants = {
      primary: 'bg-gradient-to-r from-amber-500 to-amber-600 text-charcoal-900 shadow-lg shadow-amber-500/20',
      secondary: 'bg-sage-500/15 border border-sage-500/30 text-sage-400',
      ghost: 'bg-transparent text-sage-400 hover:bg-sage-500/10',
    };

    return (
      <button
        ref={ref}
        className={`h-11 px-6 rounded-lg font-semibold text-sm transition-all active:scale-[0.98] ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
