'use client';
import React from 'react';

interface SkeletonProps {
  className?: string; style?: React.CSSProperties;
  rounded?: string; height?: number | string; width?: number | string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className='', style, rounded='12px', height, width,
}) => (
  <div className={['shimmer', className].filter(Boolean).join(' ')}
    style={{ borderRadius:rounded, height, width, ...style }} aria-hidden />
);

export const SkeletonAssetRow: React.FC = () => (
  <div className="flex items-center gap-3 px-4 py-3.5"
    style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }} aria-hidden>
    <Skeleton width={40} height={40} rounded="12px" style={{ flexShrink:0 }} />
    <div className="flex-1 flex flex-col gap-1.5">
      <Skeleton width="40%" height={13} rounded="6px" />
      <Skeleton width="60%" height={11} rounded="6px" />
    </div>
    <div className="flex flex-col items-end gap-1.5" style={{ flexShrink:0 }}>
      <Skeleton width={72} height={13} rounded="6px" />
      <Skeleton width={48} height={11} rounded="6px" />
    </div>
  </div>
);

export const SkeletonBalanceCard: React.FC = () => (
  <div className="mx-4 mt-3 p-5 rounded-3xl"
    style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }} aria-hidden>
    <Skeleton width="50%" height={12} rounded="6px" style={{ marginBottom:16 }} />
    <Skeleton width="65%" height={44} rounded="10px" style={{ marginBottom:8 }} />
    <Skeleton width="40%" height={14} rounded="6px" style={{ marginBottom:24 }} />
    <div className="flex justify-around">
      {Array.from({ length:4 }).map((_,i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <Skeleton width={48} height={48} rounded="14px" />
          <Skeleton width={36} height={10} rounded="4px" />
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonNewsCard: React.FC = () => (
  <div className="px-4 py-4 flex flex-col gap-3"
    style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }} aria-hidden>
    <div className="flex items-center gap-2">
      <Skeleton width={32} height={32} rounded="full" style={{ flexShrink:0 }} />
      <Skeleton width="30%" height={12} rounded="6px" />
      <Skeleton width="15%" height={12} rounded="6px" />
    </div>
    <Skeleton width="90%" height={14} rounded="6px" />
    <Skeleton width="70%" height={14} rounded="6px" />
    <Skeleton width={80} height={24} rounded="8px" />
  </div>
);

export const SkeletonPositionCard: React.FC = () => (
  <div className="p-4 rounded-2xl"
    style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }} aria-hidden>
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-2.5">
        <Skeleton width={40} height={40} rounded="12px" />
        <div className="flex flex-col gap-1.5">
          <Skeleton width={48} height={13} rounded="6px" />
          <Skeleton width={72} height={11} rounded="6px" />
        </div>
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <Skeleton width={80} height={13} rounded="6px" />
        <Skeleton width={56} height={11} rounded="6px" />
      </div>
    </div>
    <Skeleton height={6} rounded="full" style={{ marginBottom:12 }} />
    <div className="flex justify-between">
      <Skeleton width="30%" height={32} rounded="8px" />
      <Skeleton width="40%" height={32} rounded="8px" />
    </div>
  </div>
);

export default Skeleton;
