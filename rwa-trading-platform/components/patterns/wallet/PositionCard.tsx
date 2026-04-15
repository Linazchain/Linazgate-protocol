'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Text } from '@/components/primitives';
import { AssetIcon, ChangeIndicator } from '@/components/patterns/shared';
import type { WalletPosition } from '@/types/wallet';

interface PositionCardProps { position: WalletPosition; totalValue: number; }

const fmt  = (n: number, d = 2) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

export const PositionCard: React.FC<PositionCardProps> = ({ position: p, totalValue }) => {
  const router  = useRouter();
  const profit  = p.pnl >= 0;

  return (
    <button
      onClick={() => router.push(`/asset/${p.assetId}`)}
      className="p-4 rounded-2xl text-left w-full transition-all active:scale-[0.98]"
      style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}
    >
      {/* Top row — identity + value */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <AssetIcon symbol={p.iconSymbol ?? "DEFAULT"} color={p.iconColor ?? "#6B7280"} size="md" />
          <div>
            <Text variant="smallSemi" color="primary">{p.symbol}</Text>
            <Text variant="micro"     color="tertiary">{p.name}</Text>
          </div>
        </div>
        <div className="text-right">
          <Text variant="smallSemi" color="primary" numeric>${fmt(p.valueUsdt ?? 0)}</Text>
          <Text variant="micro"     color="tertiary" numeric>{fmt(p.quantity, 6)} {p.symbol}</Text>
        </div>
      </div>

      {/* Allocation bar */}
      <div className="mb-3">
        <div className="flex justify-between mb-1">
          <Text variant="micro" color="tertiary">Allocation</Text>
          <Text variant="micro" color="secondary" numeric>{p.allocation.toFixed(1)}%</Text>
        </div>
        <div className="h-1 rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.08)' }}>
          <div className="h-full rounded-full transition-all"
            style={{ width:`${p.allocation}%`, background: p.iconColor ?? "#6B7280" }} />
        </div>
      </div>

      {/* Bottom row — PNL + avg cost */}
      <div className="flex items-center justify-between">
        <div>
          <Text variant="micro" color="tertiary">Avg Cost</Text>
          <Text variant="captionMedium" color="secondary" numeric>${fmt(p.avgCost)}</Text>
        </div>
        <div className="text-right">
          <Text variant="micro" color="tertiary">Unrealized PNL</Text>
          <div className="flex items-center justify-end gap-1.5">
            <Text variant="captionMedium" color={profit ? 'profit' : 'loss'} numeric>
              {profit ? '+' : ''}{fmt(p.pnl)}
            </Text>
            <ChangeIndicator value={p.pnlPct} size="sm" />
          </div>
        </div>
      </div>
    </button>
  );
};
export default PositionCard;
