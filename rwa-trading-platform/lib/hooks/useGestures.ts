'use client';
import { useRef, useCallback } from 'react';

interface PullToRefreshOptions { onRefresh: () => Promise<void>; threshold?: number; disabled?: boolean; }

export function usePullToRefresh({ onRefresh, threshold = 80, disabled = false }: PullToRefreshOptions) {
  const startY    = useRef(0);
  const pulling   = useRef(false);
  const triggered = useRef(false);

  const onTouchStart = useCallback((e: TouchEvent) => {
    if (disabled) return;
    const el = e.currentTarget as HTMLElement;
    if (el.scrollTop > 0) return;
    startY.current = e.touches[0].clientY;
    pulling.current = true;
    triggered.current = false;
  }, [disabled]);

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!pulling.current || triggered.current) return;
    const dy = e.touches[0].clientY - startY.current;
    if (dy > threshold) { triggered.current = true; pulling.current = false; }
  }, [threshold]);

  const onTouchEnd = useCallback(async () => {
    if (!triggered.current) { pulling.current = false; return; }
    triggered.current = false;
    await onRefresh();
  }, [onRefresh]);

  return { onTouchStart, onTouchMove, onTouchEnd };
}

interface SwipeOptions { onSwipeLeft?: () => void; onSwipeRight?: () => void; threshold?: number; }

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 50 }: SwipeOptions) {
  const startX = useRef(0);
  const startY = useRef(0);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  }, []);

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    const dy = e.changedTouches[0].clientY - startY.current;
    if (Math.abs(dx) < Math.abs(dy) || Math.abs(dx) < threshold) return;
    if (dx < 0) onSwipeLeft?.(); else onSwipeRight?.();
  }, [onSwipeLeft, onSwipeRight, threshold]);

  return { onTouchStart, onTouchEnd };
}
