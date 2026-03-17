'use client';
import React, { useState, useRef, useCallback } from 'react';
import { Spinner } from '@/components/ui/Spinner';

interface Props { onRefresh: () => Promise<void>; children: React.ReactNode; threshold?: number; }

export const PullToRefresh: React.FC<Props> = ({ onRefresh, children, threshold = 72 }) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing,   setRefreshing]   = useState(false);
  const startY    = useRef(0);
  const pulling   = useRef(false);
  const triggered = useRef(false);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.currentTarget as HTMLElement;
    if (t.scrollTop > 0 || refreshing) return;
    startY.current = e.touches[0].clientY;
    pulling.current = true;
    triggered.current = false;
  }, [refreshing]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!pulling.current || refreshing) return;
    const dy = e.touches[0].clientY - startY.current;
    if (dy > 0) { setPullDistance(Math.min(dy * 0.5, threshold + 20)); if (dy > threshold) triggered.current = true; }
  }, [refreshing, threshold]);

  const onTouchEnd = useCallback(async () => {
    if (!pulling.current) return;
    pulling.current = false;
    if (!triggered.current) { setPullDistance(0); return; }
    setRefreshing(true); setPullDistance(threshold);
    try { await onRefresh(); } finally { setRefreshing(false); setPullDistance(0); triggered.current = false; }
  }, [onRefresh, threshold]);

  const progress = Math.min(pullDistance / threshold, 1);

  return (
    <div style={{ position:'relative', height:'100%', overflow:'auto' }}
      onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
      {(pullDistance > 0 || refreshing) && (
        <div className="flex items-center justify-center"
          style={{ position:'sticky', top:0, zIndex:10, height: Math.max(pullDistance, refreshing ? threshold : 0), opacity: refreshing ? 1 : progress, transition: pulling.current ? 'none' : 'all 300ms ease' }}
          aria-live="polite" aria-label={refreshing ? 'Refreshing' : 'Pull to refresh'}>
          <div className="flex items-center justify-center w-9 h-9 rounded-full"
            style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)', transform:`rotate(${progress*180}deg) scale(${0.6+progress*0.4})`, transition: pulling.current ? 'none' : 'transform 300ms ease' }}>
            {refreshing
              ? <Spinner size="xs" />
              : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color:'var(--text-muted)' }}><path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>
            }
          </div>
        </div>
      )}
      {children}
    </div>
  );
};
export default PullToRefresh;
