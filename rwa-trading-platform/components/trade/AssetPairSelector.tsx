'use client';
import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface Pair { base: string; quote: string; price: number; change: number; iconBg: string; }

const PAIRS: Pair[] = [
  { base: 'BTC',  quote: 'USDT', price: 67240,  change: 1.83,  iconBg: '#F7931A' },
  { base: 'ETH',  quote: 'USDT', price: 3518.9, change: -0.72, iconBg: '#627EEA' },
  { base: 'RETA', quote: 'USDT', price: 2.847,  change: 5.32,  iconBg: '#10b981' },
  { base: 'GLDT', quote: 'USDT', price: 1924.6, change: 0.91,  iconBg: '#f59e0b' },
  { base: 'BNB',  quote: 'USDT', price: 412.3,  change: 2.14,  iconBg: '#F3BA2F' },
];

interface AssetPairSelectorProps {
  selected: Pair;
  onSelect: (pair: Pair) => void;
}

export const AssetPairSelector: React.FC<AssetPairSelectorProps> = ({ selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const isPos = selected.change >= 0;

  const filtered = PAIRS.filter(p =>
    `${p.base}${p.quote}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-3 border-b border-midnight-700 w-full hover:bg-midnight-800/40 transition-colors">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: selected.iconBg }}>
          {selected.base[0]}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-base font-bold text-charcoal-50">{selected.base}</span>
          <span className="text-sm text-charcoal-500">/ {selected.quote}</span>
          <ChevronDown className="w-4 h-4 text-charcoal-600" />
        </div>
        <div className="ml-auto text-right">
          <p className="text-sm font-semibold font-mono text-charcoal-100">${selected.price.toLocaleString()}</p>
          <p className={`text-xs font-medium ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPos ? '+' : ''}{selected.change.toFixed(2)}%
          </p>
        </div>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-charcoal-900/80 backdrop-blur-sm">
          <div className="bg-midnight-900 border-b border-midnight-700 px-4 pt-12 pb-3">
            <div className="flex items-center gap-2 bg-midnight-800 rounded-xl px-3 border border-midnight-600" style={{ height: '44px' }}>
              <Search className="w-4 h-4 text-charcoal-600" />
              <input autoFocus value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search pairs…" className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map(pair => (
              <button key={`${pair.base}${pair.quote}`}
                onClick={() => { onSelect(pair); setOpen(false); setQ(''); }}
                className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-midnight-800 transition-colors border-b border-midnight-800/60">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: pair.iconBg }}>
                  {pair.base[0]}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-charcoal-100">{pair.base}/{pair.quote}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-charcoal-200">${pair.price.toLocaleString()}</p>
                  <p className={`text-xs ${pair.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                  </p>
                </div>
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(false)} className="p-5 text-sm text-charcoal-500 border-t border-midnight-700">Cancel</button>
        </div>
      )}
    </>
  );
};
export default AssetPairSelector;
