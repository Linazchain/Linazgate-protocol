'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { IconLock, IconLockOpen } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { AssetIcon } from '@/components/patterns/shared';
import type { YieldOpportunity } from '@/types/discover';

const fmtTvl = (n: number) =>
  n >= 1e9 ? `$${(n/1e9).toFixed(1)}B` : `$${(n/1e6).toFixed(1)}M`;

const countdown = (ms: number) => {
  const d = Math.floor(ms / 86400000);
  return d > 0 ? `${d}d left` : 'Ending soon';
};

interface YieldCardProps { opportunity: YieldOpportunity; }

export const YieldCard: React.FC<YieldCardProps> = ({ opportunity: y }) => {
  const router    = useRouter();
  const flexible  = y.lockupDays === 0;
  const timeLeft  = y.endsAt ? y.endsAt - Date.now() : null;

  return (
    <button
      onClick={() => router.push(`/asset/${y.assetId}`)}
      className="flex items-center gap-3 px-4 py-4 w-full text-left transition-colors active:bg-white/03"
      style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}
    >
      <AssetIcon symbol={y.iconSymbol} color={y.iconColor} size="md" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Text variant="smallSemi" color="primary">{y.name}</Text>
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs"
            style={{
              background: flexible ? 'rgba(52,211,153,0.10)' : 'rgba(96,165,250,0.10)',
              color:      flexible ? 'var(--profit)'          : 'var(--info)',
            }}>
            {flexible
              ? <><IconLockOpen size={10} stroke={2}/> Flexible</>
              : <><IconLock     size={10} stroke={2}/> {y.lockupDays}D</>
            }
          </span>
          {timeLeft && timeLeft > 0 && (
            <span className="text-xs" style={{ color:'var(--warning)' }}>{countdown(timeLeft)}</span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <Text variant="micro" color="tertiary">Staked: {fmtTvl(y.totalStaked)}</Text>
          <Text variant="micro" color="tertiary">·</Text>
          <Text variant="micro" color="tertiary">Min ${y.minUsdt}</Text>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <Text variant="smallSemi" color="profit" numeric>{y.apr}% APR</Text>
        {y.apyBonus && (
          <Text variant="micro" color="warning" numeric>+{y.apyBonus}% bonus</Text>
        )}
      </div>
    </button>
  );
};
export default YieldCard;
