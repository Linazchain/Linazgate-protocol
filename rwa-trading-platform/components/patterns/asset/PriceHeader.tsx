'use client';
import React from 'react';
import { Text, Spacer } from '@/components/primitives';
import { AssetIcon, ChangeIndicator } from '@/components/patterns/shared';
import { formatPrice } from '@/components/patterns/shared/PriceLabel';
import type { Asset } from '@/types/asset';

interface PriceHeaderProps {
  asset:        Asset;
  scrubPrice?:  number | null;   // live price while scrubbing chart
}

export const PriceHeader: React.FC<PriceHeaderProps> = ({ asset, scrubPrice }) => {
  const displayPrice = scrubPrice ?? asset.price.current;
  const isScrubbing  = scrubPrice !== null && scrubPrice !== undefined;

  return (
    <div className="px-4 pt-4 pb-2">
      {/* Asset identity */}
      <div className="flex items-center gap-3 mb-4">
        <AssetIcon symbol={asset.iconSymbol} color={asset.iconColor} size="lg" />
        <div>
          <Text variant="title" color="primary">{asset.name}</Text>
          <Text variant="caption" color="tertiary">{asset.symbol} · {asset.category}</Text>
        </div>
      </div>

      {/* Price */}
      <Text variant="display" color="primary" numeric>
        ${formatPrice(displayPrice)}
      </Text>
      <Spacer size="1" />

      {isScrubbing ? (
        <Text variant="caption" color="tertiary">
          {(() => { const d = new Date(); return `${String(d.getUTCHours()).padStart(2,"0")}:${String(d.getUTCMinutes()).padStart(2,"0")} UTC`; })()}
        </Text>
      ) : (
        <div className="flex items-center gap-2">
          <ChangeIndicator value={asset.price.changePct24h} size="md" />
          <Text variant="caption" color="tertiary">24h</Text>
          <Text variant="caption" color={asset.price.change24h >= 0 ? 'profit' : 'loss'} numeric>
            {asset.price.change24h >= 0 ? '+' : ''}{formatPrice(asset.price.change24h)}
          </Text>
        </div>
      )}
    </div>
  );
};
export default PriceHeader;
