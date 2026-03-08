'use client';
import React, { useState } from 'react';
import { BottomSheet } from '@/components/shared/BottomSheet';
import { Button } from '@/components/shared/Button';
import { Toggle } from '@/components/shared/Toggle';

export interface FilterState {
  sort: 'price' | 'change' | 'volume' | 'name';
  order: 'asc' | 'desc';
  category: string[];
  onlyGainers: boolean;
}

const defaultFilters: FilterState = {
  sort: 'volume', order: 'desc', category: [], onlyGainers: false,
};

const sortOptions = [
  { id: 'volume', label: 'Volume' },
  { id: 'change', label: '24h Change' },
  { id: 'price',  label: 'Price' },
  { id: 'name',   label: 'Name' },
] as const;

const categories = [
  { id: 'crypto',    label: 'Crypto',      color: 'text-azure-400 border-azure-500/40 bg-azure-500/10' },
  { id: 'estate',    label: 'Real Estate', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
  { id: 'commodity', label: 'Commodities', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
  { id: 'bond',      label: 'Bonds',       color: 'text-azure-400 border-azure-500/40 bg-azure-500/10' },
  { id: 'equity',    label: 'Equities',    color: 'text-violet-400 border-violet-500/40 bg-violet-500/10' },
];

interface MarketFiltersProps {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (f: FilterState) => void;
}

export const MarketFilters: React.FC<MarketFiltersProps> = ({ open, onClose, filters, onApply }) => {
  const [local, setLocal] = useState<FilterState>(filters);

  const toggleCategory = (id: string) =>
    setLocal(f => ({
      ...f,
      category: f.category.includes(id) ? f.category.filter(c => c !== id) : [...f.category, id],
    }));

  const reset = () => setLocal(defaultFilters);

  const apply = () => { onApply(local); onClose(); };

  return (
    <BottomSheet open={open} onClose={onClose} title="Filter & Sort">
      <div className="space-y-5 pb-2">

        {/* Sort by */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Sort By</p>
          <div className="grid grid-cols-2 gap-2">
            {sortOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setLocal(f => ({ ...f, sort: opt.id as FilterState['sort'] }))}
                className={[
                  'py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                  local.sort === opt.id
                    ? 'bg-sage-500/20 text-sage-300 border-sage-500/40'
                    : 'bg-midnight-800 text-charcoal-400 border-midnight-600 hover:border-midnight-500',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Order */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Order</p>
          <div className="flex gap-2">
            {(['desc', 'asc'] as const).map(o => (
              <button
                key={o}
                onClick={() => setLocal(f => ({ ...f, order: o }))}
                className={[
                  'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                  local.order === o
                    ? 'bg-sage-500/20 text-sage-300 border-sage-500/40'
                    : 'bg-midnight-800 text-charcoal-400 border-midnight-600',
                ].join(' ')}
              >
                {o === 'desc' ? '↓ Descending' : '↑ Ascending'}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Asset Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const active = local.category.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200',
                    active ? cat.color : 'bg-midnight-800 text-charcoal-500 border-midnight-600',
                  ].join(' ')}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Only gainers */}
        <Toggle
          checked={local.onlyGainers}
          onChange={v => setLocal(f => ({ ...f, onlyGainers: v }))}
          label="Show Gainers Only"
          description="Hide assets with negative 24h change"
        />

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" fullWidth onClick={reset}>Reset</Button>
          <Button variant="primary" fullWidth onClick={apply}>Apply Filters</Button>
        </div>
      </div>
    </BottomSheet>
  );
};

export { defaultFilters };
export default MarketFilters;
