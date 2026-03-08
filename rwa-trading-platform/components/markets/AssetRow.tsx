'use client';
import React from 'react';
import { Star } from 'lucide-react';
import type { Asset } from '@/components/home/AssetListItem';

const fmt = (n: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
const fmtPrice = (n: number) => n >= 1000 ? fmt(n) : n >= 1 ? n.toFixed(4) : n.toFixed(6);
const fmtVol = (n: number) => {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`;
  return `$${(n / 1e3).toFixed(0)}K`;
};

interface AssetRowProps {
  asset: Asset & { volume24h?: number };
  onPress: (asset: Asset) => void;
  onFavoriteToggle?: (id: string) => void;
  showVolume?: boolean;
  rank?: number;
}

export const AssetRow: React.FC<AssetRowProps> = ({
  asset, onPress, onFavoriteToggle, showVolume = false, rank,
}) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      onClick={() => onPress(asset)}
      className="flex items-center gap-3 px-4 py-3.5 hover:bg-midnight-800/50 active:bg-midnight-800 transition-colors duration-150 cursor-pointer"
    >
      {/* Rank */}
      {rank !== undefined && (
        <span className="w-5 text-center text-xs text-charcoal-700 font-mono flex-shrink-0">{rank}</span>
      )}

      {/* Favorite */}
      {onFavoriteToggle && (
        <button
          className="flex-shrink-0"
          onClick={e => { e.stopPropagation(); onFavoriteToggle(asset.id); }}
        >
          <Star className={`w-4 h-4 transition-colors ${asset.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-charcoal-700 hover:text-charcoal-500'}`} />
        </button>
      )}

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
        style={{ background: asset.iconBg }}
      >
        {asset.iconText}
      </div>

      {/* Name + volume */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100">{asset.symbol}</p>
        <p className="text-xs text-charcoal-600 truncate">
          {showVolume && asset.volume24h ? fmtVol(asset.volume24h) : asset.name}
        </p>
      </div>

      {/* Price */}
      <div className="text-center hidden sm:block">
        <p className="text-sm font-mono text-charcoal-300">${fmtPrice(asset.price)}</p>
      </div>

      {/* Change badge */}
      <div className="flex-shrink-0 min-w-[60px] text-right">
        <span className={[
          'inline-block px-2 py-1 rounded-lg text-xs font-semibold',
          isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400',
        ].join(' ')}>
          {isPositive ? '+' : ''}{fmt(asset.change24h)}%
        </span>
      </div>
    </div>
  );
};

export default AssetRow;
