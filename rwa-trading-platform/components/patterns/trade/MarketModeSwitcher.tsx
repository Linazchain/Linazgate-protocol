'use client';
import React from 'react';
import { useTradeStore } from '@/store';
import type { MarketMode } from '@/store/slices/tradeSlice';

const MODES: { id: MarketMode; label: string }[] = [
  { id: 'spot',    label: 'Spot'    },
  { id: 'futures', label: 'Futures' },
  { id: 'swap',    label: 'Swap'    },
];

export const MarketModeSwitcher: React.FC = () => {
  const { marketMode, setMarketMode } = useTradeStore();
  return (
    <div className="flex items-center px-4 mt-4 gap-2">
      {MODES.map(m => {
        const on = marketMode === m.id;
        return (
          <button
            key={m.id}
            onClick={() => setMarketMode(m.id)}
            className="px-4 py-1.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
            style={{
              background: on ? 'rgba(255,255,255,0.12)' : 'transparent',
              color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
              border:     `1px solid ${on ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
};
export default MarketModeSwitcher;
