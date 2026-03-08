'use client';
import React, { useRef } from 'react';
import { Star, Flame, Zap, Sparkles, TrendingUp, Bitcoin, BarChart2 } from 'lucide-react';

export type CategoryTab = 'favorites' | 'hot' | 'alpha' | 'new' | 'gainers' | 'crypto' | 'futures';

interface Tab {
  id: CategoryTab;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

const tabs: Tab[] = [
  { id: 'favorites', label: 'Favorites', icon: <Star className="w-3 h-3" /> },
  { id: 'hot',       label: 'Hot',       icon: <Flame className="w-3 h-3" /> },
  { id: 'alpha',     label: 'Alpha',     icon: <Zap className="w-3 h-3" /> },
  { id: 'new',       label: 'New',       icon: <Sparkles className="w-3 h-3" />, badge: 4 },
  { id: 'gainers',   label: 'Gainers',   icon: <TrendingUp className="w-3 h-3" /> },
  { id: 'crypto',    label: 'Crypto',    icon: <Bitcoin className="w-3 h-3" /> },
  { id: 'futures',   label: 'Futures',   icon: <BarChart2 className="w-3 h-3" /> },
];

interface CategoryTabsProps {
  active: CategoryTab;
  onChange: (tab: CategoryTab) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ active, onChange }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-5">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 px-4 overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {tabs.map(tab => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium',
                'transition-all duration-200 flex-shrink-0 relative',
                isActive
                  ? 'bg-sage-500/20 text-sage-300 border border-sage-500/40'
                  : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent hover:border-midnight-600',
              ].join(' ')}
            >
              {tab.icon && (
                <span className={isActive ? 'text-sage-400' : 'text-charcoal-600'}>
                  {tab.icon}
                </span>
              )}
              {tab.label}
              {tab.badge !== undefined && (
                <span className="ml-0.5 min-w-[16px] h-4 px-1 bg-sage-500/30 text-sage-300 rounded-full text-[9px] font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {/* Bottom border */}
      <div className="mt-3 mx-4 h-px bg-midnight-700/60" />
    </div>
  );
};

export default CategoryTabs;
