'use client';
import React from 'react';
import { Text, Spacer } from '@/components/primitives';
import { Button } from '@/components/ui/Button';

export interface EmptyStateProps {
  icon?: React.ReactNode; title: string; description?: string;
  action?: { label: string; onClick: () => void; variant?: 'primary'|'secondary' };
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action, className='' }) => (
  <div className={['flex flex-col items-center justify-center text-center py-14 px-8', className].join(' ')}>
    {icon && (
      <>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--edge-light)', color:'var(--text-muted)' }}
        >{icon}</div>
        <Spacer size="5" />
      </>
    )}
    <Text variant="title" color="primary">{title}</Text>
    {description && <><Spacer size="2" /><Text variant="small" color="secondary" style={{ maxWidth:260 }}>{description}</Text></>}
    {action && <><Spacer size="6" /><Button variant={action.variant ?? 'secondary'} size="sm" onClick={action.onClick}>{action.label}</Button></>}
  </div>
);
export default EmptyState;
