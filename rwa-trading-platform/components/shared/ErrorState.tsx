import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onContactSupport?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  onContactSupport,
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
    <div className="w-16 h-16 rounded-2xl bg-red-900/20 border border-red-500/30 flex items-center justify-center mb-4">
      <AlertCircle className="w-8 h-8 text-red-400" />
    </div>
    <h3 className="text-base font-semibold text-charcoal-100 mb-1">{title}</h3>
    <p className="text-sm text-charcoal-500 max-w-xs mb-6">{message}</p>
    <div className="flex flex-col gap-2 w-full max-w-xs">
      {onRetry && (
        <Button variant="primary" fullWidth leftIcon={<RefreshCw className="w-4 h-4" />} onClick={onRetry}>
          Try Again
        </Button>
      )}
      {onContactSupport && (
        <Button variant="ghost" fullWidth onClick={onContactSupport}>Contact Support</Button>
      )}
    </div>
  </div>
);
export default ErrorState;
