'use client';
import React, { useRef, useEffect } from 'react';
import type { AssetCategory } from '@/types/asset';

// 'all' is a UI-only concept — not in AssetCategory
export type CategoryFilter = AssetCategory | 'all';

const TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all',       label: 'All'         },
  { id: 'crypto',    label: 'Crypto'      },
  { id: 'estate',    label: 'Real Estate' },
  { id: 'commodity', label: 'Commodity'   },
  { id: 'bond',      label: 'Bonds'       },
  { id: 'equity',    label: 'Equity'      },
];

interface CategoryTabsProps {
  active:   CategoryFilter;
  onChange: (c: CategoryFilter) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ active, onChange }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current?.querySelector('[data-active="true"]') as HTMLElement;
    el?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [active]);

  return (
    <div ref={ref} className="flex gap-2 px-4 py-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
      {TABS.map(tab => {
        const on = active === tab.id;
        return (
          <button
            key={tab.id}
            data-active={on}
            onClick={() => onChange(tab.id)}
            className="px-3 py-1.5 rounded-xl whitespace-nowrap text-xs font-medium transition-all active:scale-95 flex-shrink-0"
            style={{
              background: on ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
              color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
              border:     `1px solid ${on ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
export default CategoryTabs;
