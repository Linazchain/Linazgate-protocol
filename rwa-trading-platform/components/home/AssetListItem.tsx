'use client';
import React from 'react';
import { Star } from 'lucide-react';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  iconBg: string;
  iconText: string;
  price: number;
  fiatPrice: number;
  change24h: number;
  volume24h?: number;
  isFavorite?: boolean;
  category?: 'crypto' | 'estate' | 'commodity' | 'bond' | 'equity';
}

interface AssetListItemProps {
  asset: Asset;
  onPress: (asset: Asset) => void;
  onFavoriteToggle: (id: string) => void;
  currency?: string;
}

const fmt = (n: number, d = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

const fmtPrice = (n: number) => {
  if (n >= 1000) return fmt(n, 2);
  if (n >= 1) return fmt(n, 4);
  return fmt(n, 6);
};

export const AssetListItem: React.FC<AssetListItemProps> = ({
  asset, onPress, onFavoriteToggle, currency = 'USD',
}) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 active:bg-midnight-800/60 transition-colors duration-150 cursor-pointer"
      onClick={() => onPress(asset)}
    >
      {/* Favorite star */}
      <button
        className="flex-shrink-0 w-5 h-5 flex items-center justify-center"
        onClick={e => { e.stopPropagation(); onFavoriteToggle(asset.id); }}
        aria-label={asset.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Star
          className={`w-4 h-4 transition-colors duration-200 ${
            asset.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-charcoal-700 hover:text-charcoal-500'
          }`}
        />
      </button>

      {/* Asset icon */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
        style={{ background: asset.iconBg }}
      >
        {asset.iconText}
      </div>

      {/* Symbol + name */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100 leading-tight">{asset.symbol}</p>
        <p className="text-xs text-charcoal-600 truncate">{asset.name}</p>
      </div>

      {/* Price + change */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-charcoal-100 font-mono">${fmtPrice(asset.price)}</p>
        <span
          className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${
            isPositive
              ? 'text-emerald-400 bg-emerald-500/10'
              : 'text-red-400 bg-red-500/10'
          }`}
        >
          {isPositive ? '+' : ''}{fmt(asset.change24h)}%
        </span>
      </div>
    </div>
  );
};

export default AssetListItem;
