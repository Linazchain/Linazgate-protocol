'use client';
import React from 'react';
import { Text } from '@/components/primitives';

export interface ProgressBarProps {
  value: number; max?: number; color?: string; height?: number;
  label?: string; showValue?: boolean; animated?: boolean; className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value, max=100, color='var(--text-primary)', height=4,
  label, showValue=false, animated=true, className='',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={['flex flex-col gap-1.5', className].join(' ')}>
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label     && <Text variant="caption" color="tertiary">{label}</Text>}
          {showValue && <Text variant="captionMedium" color="secondary">{value}/{max}</Text>}
        </div>
      )}
      <div className="w-full rounded-full overflow-hidden"
        style={{ height, background:'rgba(255,255,255,0.08)' }}
        role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}
      >
        <div className="h-full rounded-full"
          style={{ width:`${pct}%`, background:color, transition: animated ? 'width 0.5s cubic-bezier(0.4,0,0.2,1)' : undefined }}
        />
      </div>
    </div>
  );
};
export default ProgressBar;
