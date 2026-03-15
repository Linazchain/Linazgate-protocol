'use client';
import React from 'react';
import { Text } from '@/components/primitives';
import { AssetIcon, PriceLabel, ChangeIndicator } from '@/components/patterns/shared';
import type { Asset } from '@/types/asset';

export interface MarketRowProps { asset: Asset; onPress: (asset: Asset) => void; }

export const MarketRow: React.FC<MarketRowProps> = ({ asset, onPress }) => (
  <button
    onClick={() => onPress(asset)}
    className="w-full flex items-center gap-3 px-4 py-3 transition-colors active:bg-white/03"
    style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
  >
    <AssetIcon symbol={asset.iconSymbol} color={asset.iconColor} size="md" />
    <div className="flex-1 flex flex-col items-start min-w-0">
      <Text variant="smallSemi" color="primary">{asset.symbol}</Text>
      <Text variant="caption"   color="tertiary" truncate>{asset.name}</Text>
    </div>
    <div className="flex flex-col items-end gap-1 flex-shrink-0">
      <PriceLabel price={asset.price.current} variant="smallSemi" />
      <ChangeIndicator value={asset.price.changePct24h} size="sm" />
    </div>
  </button>
);
export default MarketRow;
