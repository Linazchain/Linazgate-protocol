'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Text } from '@/components/primitives';
import { AssetIcon, ChangeIndicator } from '@/components/patterns/shared';
import type { TrendingAsset } from '@/types/discover';

interface TrendingRowProps { asset: TrendingAsset; rank: number; }

const fmt = (p: number) =>
  p >= 1000 ? `$${p.toLocaleString('en-US', { maximumFractionDigits:2 })}`
            : `$${p.toFixed(p < 1 ? 4 : 2)}`;

export const TrendingRow: React.FC<TrendingRowProps> = ({ asset: a, rank }) => {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push(`/asset/${a.assetId}`)}
      className="flex items-center gap-3 px-4 py-3.5 w-full transition-colors active:bg-white/03"
      style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Rank */}
      <span className="w-6 flex-shrink-0 text-center text-xs font-bold"
        style={{ color: rank <= 3 ? 'var(--warning)' : 'var(--text-muted)' }}>
        #{rank}
      </span>

      <AssetIcon symbol={a.iconSymbol} color={a.iconColor ?? "#0f1012"} size="md" />

      <div className="flex-1 min-w-0">
        <Text variant="smallSemi" color="primary">{a.symbol}</Text>
        <Text variant="micro" color="tertiary" truncate>{a.reason}</Text>
      </div>

      <div className="text-right flex-shrink-0">
        <Text variant="smallSemi" color="primary" numeric>{fmt(a.price)}</Text>
        <div className="flex justify-end mt-0.5">
          <ChangeIndicator value={a.changePct7d ?? 0} size="sm" />
        </div>
      </div>
    </button>
  );
};
export default TrendingRow;
