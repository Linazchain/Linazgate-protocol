'use client';
import React, { useState } from 'react';

type MarketTab = 'spot' | 'futures' | 'rwa';

interface MarketHeaderProps {
  onTabChange?: (tab: MarketTab) => void;
}

const tabs: { id: MarketTab; label: string }[] = [
  { id: 'spot',    label: 'Spot' },
  { id: 'futures', label: 'Futures' },
  { id: 'rwa',     label: 'RWA' },
];

export const MarketHeader: React.FC<MarketHeaderProps> = ({ onTabChange }) => {
  const [active, setActive] = useState<MarketTab>('spot');

  const handle = (tab: MarketTab) => { setActive(tab); onTabChange?.(tab); };

  return (
    <div className="px-4 pt-4 pb-2">
      <h1 className="text-xl font-bold text-charcoal-50 mb-3">Markets</h1>
      <div className="flex items-center gap-1 bg-midnight-800/80 rounded-2xl p-1 border border-midnight-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handle(tab.id)}
            className={[
              'flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200',
              active === tab.id
                ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
                : 'text-charcoal-500 hover:text-charcoal-300',
            ].join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MarketHeader;
