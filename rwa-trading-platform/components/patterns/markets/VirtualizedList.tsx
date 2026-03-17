'use client';
import React, { useRef, useState, useCallback, useEffect } from 'react';

interface VirtualizedListProps<T> {
  items: T[]; itemHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  overscan?: number; className?: string;
}

export function VirtualizedList<T>({ items, itemHeight, renderItem, overscan = 5, className = '' }: VirtualizedListProps<T>) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const [scrollTop,    setScrollTop]    = useState(0);
  const [clientHeight, setClientHeight] = useState(600);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setClientHeight(el.clientHeight);
    const ro = new ResizeObserver(() => setClientHeight(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  const totalHeight  = items.length * itemHeight;
  const startIndex   = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(clientHeight / itemHeight) + overscan * 2;
  const endIndex     = Math.min(items.length - 1, startIndex + visibleCount);
  const visibleItems = items.slice(startIndex, endIndex + 1);
  const offsetY      = startIndex * itemHeight;

  return (
    <div ref={containerRef} className={['overflow-y-auto', className].filter(Boolean).join(' ')}
      onScroll={handleScroll} style={{ height:'100%', position:'relative' }} role="list">
      <div style={{ height: totalHeight, position:'relative' }}>
        <div style={{ transform:`translateY(${offsetY}px)` }}>
          {visibleItems.map((item, i) => (
            <div key={startIndex + i} style={{ height: itemHeight }} role="listitem">
              {renderItem(item, startIndex + i)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default VirtualizedList;
