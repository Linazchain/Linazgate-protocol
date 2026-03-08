import React from 'react';

interface ProgressBarProps {
  value: number;           // 0-100
  max?: number;
  color?: 'sage' | 'azure' | 'emerald' | 'amber' | 'violet' | 'red';
  size?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const colorClasses = {
  sage:    'from-sage-600 to-sage-400',
  azure:   'from-azure-600 to-azure-400',
  emerald: 'from-emerald-600 to-emerald-400',
  amber:   'from-amber-600 to-amber-400',
  violet:  'from-violet-600 to-violet-400',
  red:     'from-red-600 to-red-400',
};

const sizeClasses = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5' };

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value, max = 100, color = 'sage', size = 'sm', showLabel, animated, className = '',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-xs text-charcoal-400 mb-1">
          <span>{value}</span><span>{pct.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full bg-midnight-700 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-500 ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
export default ProgressBar;
