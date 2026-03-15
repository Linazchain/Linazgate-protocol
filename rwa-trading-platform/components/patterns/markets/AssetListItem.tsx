'use client';
import React from 'react';
import { IconStar, IconStarFilled } from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import { AssetIcon, PriceLabel, ChangeIndicator } from '@/components/patterns/shared';
import type { Asset } from '@/types/asset';

interface AssetListItemProps {
  asset: Asset; onPress: (a: Asset) => void;
  isFavorite?: boolean; onFavorite?: (id: string) => void;
}

const fmtVol = (v: number) =>
  v >= 1e9 ? `$${(v/1e9).toFixed(1)}B` : v >= 1e6 ? `$${(v/1e6).toFixed(1)}M` : `$${(v/1e3).toFixed(0)}K`;

export const AssetListItem: React.FC<AssetListItemProps> = ({
  asset, onPress, isFavorite = false, onFavorite,
}) => (
  <div
    className="flex items-center gap-3 px-4 py-3.5 transition-colors active:bg-white/03 cursor-pointer"
    style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    onClick={() => onPress(asset)}
  >
    {onFavorite && (
      <button
        onClick={e => { e.stopPropagation(); onFavorite(asset.id); }}
        className="flex-shrink-0 w-6 h-6 flex items-center justify-center"
        style={{ color: isFavorite ? 'var(--warning)' : 'var(--text-muted)' }}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? <IconStarFilled size={14}/> : <IconStar size={14} stroke={1.75}/>}
      </button>
    )}

    <AssetIcon symbol={asset.iconSymbol} color={asset.iconColor} size="md" />

    <div className="flex-1 flex flex-col items-start min-w-0">
      <Text variant="smallSemi" color="primary">{asset.symbol}</Text>
      <Text variant="caption" color="tertiary" truncate>{asset.name}</Text>
    </div>

    <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
      <Text variant="micro" color="tertiary">Vol 24h</Text>
      <Text variant="micro" color="secondary" numeric>{fmtVol(asset.price.volume24h)}</Text>
    </div>

    <div className="flex flex-col items-end gap-1 flex-shrink-0 min-w-[88px]">
      <PriceLabel price={asset.price.current} variant="smallSemi" />
      <ChangeIndicator value={asset.price.changePct24h} size="sm" />
    </div>
  </div>
);
export default AssetListItem;
