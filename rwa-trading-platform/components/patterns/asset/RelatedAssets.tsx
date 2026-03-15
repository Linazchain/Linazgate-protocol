'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Text } from '@/components/primitives';
import { AssetIcon, PriceLabel, ChangeIndicator } from '@/components/patterns/shared';
import type { Asset } from '@/types/asset';

interface RelatedAssetsProps {
  current: Asset;
  all:     Asset[];
}

export const RelatedAssets: React.FC<RelatedAssetsProps> = ({ current, all }) => {
  const router  = useRouter();
  const related = all
    .filter(a => a.id !== current.id && a.category === current.category)
    .slice(0, 4);

  if (!related.length) return null;

  return (
    <div className="px-4">
      <Text variant="title" color="primary" className="mb-3">Related Assets</Text>
      <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
        {related.map(asset => (
          <button
            key={asset.id}
            onClick={() => router.push(`/asset/${asset.id}`)}
            className="flex-shrink-0 flex flex-col gap-2 p-3 rounded-2xl w-36 text-left transition-all active:scale-95"
            style={{
              background:   'rgba(255,255,255,0.04)',
              border:       '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <AssetIcon symbol={asset.iconSymbol} color={asset.iconColor} size="sm" />
            <div>
              <Text variant="smallSemi" color="primary">{asset.symbol}</Text>
              <Text variant="micro" color="tertiary" truncate>{asset.name}</Text>
            </div>
            <PriceLabel price={asset.price.current} variant="caption" />
            <ChangeIndicator value={asset.price.changePct24h} size="sm" />
          </button>
        ))}
      </div>
    </div>
  );
};
export default RelatedAssets;
