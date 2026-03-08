import React from 'react';

type CardVariant = 'glass' | 'solid' | 'accent' | 'success' | 'warning' | 'danger';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  glass:   'bg-gradient-to-br from-sage-900/30 to-midnight-900/30 backdrop-blur-xl border border-sage-500/20',
  solid:   'bg-midnight-800 border border-midnight-700',
  accent:  'bg-gradient-to-br from-azure-900/40 to-midnight-900/40 backdrop-blur-xl border border-azure-500/30',
  success: 'bg-emerald-900/20 border border-emerald-500/30',
  warning: 'bg-amber-900/20 border border-amber-500/30',
  danger:  'bg-red-900/20 border border-red-500/30',
};

const paddingClasses = { none: '', sm: 'p-3', md: 'p-4', lg: 'p-6' };

export const Card: React.FC<CardProps> = ({
  variant = 'glass', padding = 'md', hoverable = false, children, className = '', ...props
}) => (
  <div
    className={[
      'rounded-2xl',
      variantClasses[variant],
      paddingClasses[padding],
      hoverable ? 'cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-sage active:scale-[0.99]' : '',
      className,
    ].join(' ')}
    {...props}
  >
    {children}
  </div>
);
export default Card;
