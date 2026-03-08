import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'sage' | 'violet' | 'amber';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-charcoal-700 text-charcoal-300',
  success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  danger:  'bg-red-500/20 text-red-400 border border-red-500/30',
  info:    'bg-azure-500/20 text-azure-400 border border-azure-500/30',
  sage:    'bg-sage-500/20 text-sage-400 border border-sage-500/30',
  violet:  'bg-violet-500/20 text-violet-400 border border-violet-500/30',
  amber:   'bg-amber-500/20 text-amber-400 border border-amber-500/30',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-charcoal-400', success: 'bg-emerald-400', warning: 'bg-amber-400',
  danger: 'bg-red-400', info: 'bg-azure-400', sage: 'bg-sage-400', violet: 'bg-violet-400', amber: 'bg-amber-400',
};

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', size = 'sm', dot, children, className = '' }) => (
  <span className={[
    'inline-flex items-center gap-1 font-medium rounded-full',
    size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
    variantClasses[variant], className,
  ].join(' ')}>
    {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
    {children}
  </span>
);
export default Badge;
