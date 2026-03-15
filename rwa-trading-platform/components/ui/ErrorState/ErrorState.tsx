'use client';
import React from 'react';
import { IconAlertTriangle } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';

export interface ErrorStateProps {
  title?:       string;
  description?: string;
  onRetry?:     () => void;
  className?:   string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  description = 'An unexpected error occurred. Please try again.',
  onRetry,
  className = '',
}) => (
  <div className={['flex flex-col items-center justify-center text-center py-14 px-8', className].join(' ')}>
    <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
      style={{ background: 'rgba(248,113,113,0.10)', border: '1px solid rgba(248,113,113,0.20)', color: 'var(--loss)' }}
    >
      <IconAlertTriangle size={28} stroke={1.75} />
    </div>
    <Spacer size="5" />
    <Text variant="title" color="primary">{title}</Text>
    {description && <><Spacer size="2" /><Text variant="small" color="secondary" style={{ maxWidth: 260 }}>{description}</Text></>}
    {onRetry && (
      <><Spacer size="6" />
      <button onClick={onRetry}
        className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-primary)', border: '1px solid rgba(255,255,255,0.12)' }}
      >
        Try again
      </button></>
    )}
  </div>
);
export default ErrorState;
