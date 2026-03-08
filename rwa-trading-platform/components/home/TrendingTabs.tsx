'use client';
import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

type TrendFilter = 'gainers' | 'losers';

interface TrendAsset {
  symbol: string;
  change: number;
  price: string;
}

const gainers: TrendAsset[] = [
  { symbol: 'CRBN', change: 7.44,  price: '$32.18' },
  { symbol: 'ARTF', change: 3.67,  price: '$145.20' },
  { symbol: 'RETA', change: 5.32,  price: '$2.85' },
];

const losers: TrendAsset[] = [
  { symbol: 'OILT', change: -1.24, price: '$78.35' },
  { symbol: 'ETH',  change: -0.72, price: '$3,518' },
  { symbol: 'TBND', change: -0.18, price: '$98.24' },
];

export const TrendingTabs: React.FC = () => {
  const [filter, setFilter] = useState<TrendFilter>('gainers');
  const items = filter === 'gainers' ? gainers : losers;

  return (
    <div className="px-4 mt-5">
      {/* Toggle */}
      <div className="flex items-center gap-2 mb-3">
        {(['gainers', 'losers'] as TrendFilter[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={[
              'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200',
              filter === f
                ? f === 'gainers'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'text-charcoal-500 border border-transparent hover:border-midnight-600',
            ].join(' ')}
          >
            {f === 'gainers'
              ? <TrendingUp className="w-3 h-3" />
              : <TrendingDown className="w-3 h-3" />}
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Mini list */}
      <div className="space-y-2">
        {items.map(item => (
          <div
            key={item.symbol}
            className="flex items-center justify-between bg-midnight-800/50 rounded-xl px-3 py-2.5 border border-midnight-700/50 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.98]"
          >
            <span className="text-sm font-semibold text-charcoal-100">{item.symbol}</span>
            <span className="text-xs text-charcoal-500 font-mono">{item.price}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
              item.change >= 0
                ? 'text-emerald-400 bg-emerald-500/10'
                : 'text-red-400 bg-red-500/10'
            }`}>
              {item.change >= 0 ? '+' : ''}{item.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTabs;
