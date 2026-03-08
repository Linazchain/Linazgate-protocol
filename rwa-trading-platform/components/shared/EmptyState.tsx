import React from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon, title, description, action, secondaryAction, className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
    {icon && (
      <div className="w-16 h-16 rounded-2xl bg-midnight-800 border border-midnight-700 flex items-center justify-center mb-4 text-charcoal-500">
        {icon}
      </div>
    )}
    <h3 className="text-base font-semibold text-charcoal-200 mb-1">{title}</h3>
    {description && <p className="text-sm text-charcoal-500 max-w-xs mb-6">{description}</p>}
    {(action || secondaryAction) && (
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {action && <Button variant="primary" fullWidth onClick={action.onClick}>{action.label}</Button>}
        {secondaryAction && <Button variant="ghost" fullWidth onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
      </div>
    )}
  </div>
);
export default EmptyState;
