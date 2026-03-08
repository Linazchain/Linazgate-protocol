'use client';
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Asset } from '@/components/home/AssetListItem';

const fmtPrice = (n: number) => {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  if (n >= 1) return `$${n.toFixed(2)}`;
  return `$${n.toFixed(4)}`;
};

interface AssetCardProps {
  asset: Asset;
  onPress: (asset: Asset) => void;
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset, onPress }) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      onClick={() => onPress(asset)}
      className="p-4 rounded-2xl border border-midnight-700 bg-midnight-800/60 hover:border-sage-500/30 hover:bg-midnight-800 active:scale-[0.97] transition-all duration-200 cursor-pointer"
      style={{ backdropFilter: 'blur(8px)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white"
          style={{ background: asset.iconBg }}
        >
          {asset.iconText}
        </div>
        <span className={[
          'flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg',
          isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400',
        ].join(' ')}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
        </span>
      </div>

      {/* Symbol */}
      <p className="text-sm font-bold text-charcoal-100">{asset.symbol}</p>
      <p className="text-xs text-charcoal-600 truncate mb-3">{asset.name}</p>

      {/* Price + sparkline placeholder */}
      <div className="flex items-end justify-between">
        <p className="text-base font-semibold font-mono text-charcoal-100">{fmtPrice(asset.price)}</p>
        {/* Mini sparkline bars */}
        <div className="flex items-end gap-0.5 h-6">
          {Array.from({ length: 8 }).map((_, i) => {
            const h = 20 + Math.random() * 80;
            return (
              <div
                key={i}
                className={`w-1 rounded-sm transition-all ${isPositive ? 'bg-emerald-500/60' : 'bg-red-500/60'}`}
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AssetCard;
