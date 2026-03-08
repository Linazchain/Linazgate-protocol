import React from 'react';

interface SkeletonProps { className?: string; rounded?: string; }
interface SkeletonCardProps { rows?: number; hasAvatar?: boolean; }

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', rounded = 'rounded-lg' }) => (
  <div className={`${rounded} bg-midnight-700/60 animate-pulse ${className}`} />
);

export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ lines = 1, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'}`} />
    ))}
  </div>
);

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ rows = 3, hasAvatar = false }) => (
  <div className="glass-card rounded-2xl p-4 space-y-3">
    {hasAvatar && (
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
    )}
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i % 2 === 0 ? 'w-full' : 'w-5/6'}`} />
    ))}
  </div>
);

export default Skeleton;
