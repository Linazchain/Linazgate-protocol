'use client';
import React from 'react';

export interface SkeletonProps {
  width?:     string | number;
  height?:    string | number;
  radius?:    string;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%', height = 14, radius = '6px', className = '',
}) => (
  <span
    className={['block flex-shrink-0 shimmer', className].join(' ')}
    style={{ width, height, borderRadius: radius }}
    aria-hidden
  />
);

// Convenience: full asset row skeleton used in lists
export const SkeletonAssetRow: React.FC = () => (
  <div className="flex items-center gap-3 px-4 py-3 border-b border-sage-500/08">
    <Skeleton width={36} height={36} radius="50%" />
    <div className="flex-1 flex flex-col gap-2">
      <Skeleton width="35%" height={13} />
      <Skeleton width="55%" height={11} />
    </div>
    <div className="flex flex-col items-end gap-2">
      <Skeleton width={72} height={13} />
      <Skeleton width={52} height={20} radius="6px" />
    </div>
  </div>
);

export default Skeleton;
