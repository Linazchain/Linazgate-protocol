'use client';
import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Toggle } from '@/components/shared/Toggle';
import { Badge } from '@/components/shared/Badge';

interface WalletAsset {
  id: string; symbol: string; name: string; iconBg: string; iconText: string;
  balance: number; usdValue: number; change24h: number;
}

const ASSETS: WalletAsset[] = [
  { id: 'usdt', symbol: 'USDT', name: 'Tether',             iconBg: '#26A17B', iconText: '₮',  balance: 12_480.50, usdValue: 12_480.50, change24h: 0 },
  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',             iconBg: '#F7931A', iconText: '₿',  balance: 0.186,     usdValue: 12_506.64, change24h: 1.83 },
  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',            iconBg: '#627EEA', iconText: 'Ξ',  balance: 2.45,      usdValue: 8_621.31,  change24h: -0.72 },
  { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A', iconBg: '#10b981', iconText: 'RE', balance: 840,       usdValue: 2_391.48,  change24h: 5.32 },
  { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',          iconBg: '#f59e0b', iconText: 'Au', balance: 0.5,       usdValue: 962.30,    change24h: 0.91 },
];

interface SpotWalletProps {
  onAssetPress: (id: string) => void;
}

export const SpotWallet: React.FC<SpotWalletProps> = ({ onAssetPress }) => {
  const [query, setQuery] = useState('');
  const [hideSmall, setHideSmall] = useState(false);

  const filtered = ASSETS
    .filter(a => !hideSmall || a.usdValue >= 1)
    .filter(a => a.symbol.toLowerCase().includes(query.toLowerCase()) || a.name.toLowerCase().includes(query.toLowerCase()));

  const totalUSD = ASSETS.reduce((s, a) => s + a.usdValue, 0);

  return (
    <div className="px-4 mt-4">
      {/* Search */}
      <div className="flex items-center gap-2 bg-midnight-800/60 border border-midnight-600 rounded-xl px-3 mb-3" style={{ height: '44px' }}>
        <Search className="w-4 h-4 text-charcoal-600" />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search assets…"
          className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none" />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-3">
        <Toggle checked={hideSmall} onChange={setHideSmall} label="Hide small balances" size="sm" />
        <span className="text-xs text-charcoal-600">{filtered.length} assets</span>
      </div>

      {/* Asset rows */}
      <div className="space-y-1">
        {filtered.map(asset => {
          const isPos = asset.change24h >= 0;
          const pct = (asset.usdValue / totalUSD) * 100;
          return (
            <button key={asset.id} onClick={() => onAssetPress(asset.id)}
              className="flex items-center gap-3 w-full px-3 py-3.5 rounded-2xl bg-midnight-800/50 border border-midnight-700/50 hover:border-midnight-600 transition-all active:scale-[0.98]">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: asset.iconBg }}>
                {asset.iconText}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-semibold text-charcoal-100">{asset.symbol}</p>
                <p className="text-xs text-charcoal-600 truncate">{asset.balance.toLocaleString()} {asset.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold font-mono text-charcoal-200">${asset.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                {asset.change24h !== 0 && (
                  <span className={`text-xs ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isPos ? '+' : ''}{asset.change24h.toFixed(2)}%
                  </span>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-charcoal-700 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default SpotWallet;
