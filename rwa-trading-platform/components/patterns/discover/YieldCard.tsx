'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { IconLock, IconLockOpen } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { AssetIcon } from '@/components/patterns/shared';
import type { YieldOpportunity } from '@/types/discover';

// Helper to format TVL values
const fmtTvl = (n: number) =>
  n >= 1e9 ? `$${(n / 1e9).toFixed(1)}B` : `$${(n / 1e6).toFixed(1)}M`;

interface YieldCardProps {
  opportunity: YieldOpportunity;
}

export const YieldCard: React.FC<YieldCardProps> = ({ opportunity: y }) => {
  const router = useRouter();

  // Use blueprint fields directly
  const flexible = y.isFlexible;
  const timeLeftStr = y.timeLeft; // Already a formatted string like "2d left"

  // Extract numeric days from lockPeriod if needed (optional fallback)
  const lockDays = y.lockPeriod ? parseInt(y.lockPeriod) || undefined : undefined;

  return (
    <button
      onClick={() => router.push(`/asset/${y.id}`)} // Using y.id as asset identifier
      className="flex items-center gap-3 px-4 py-4 w-full text-left transition-colors active:bg-white/03"
      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Asset Icon uses blueprint fields */}
      <AssetIcon symbol={y.assetSymbol} color={y.assetColor} size="md" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Text variant="smallSemi" color="primary">{y.title}</Text>

          {/* Lock period badge */}
          <span
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-xs"
            style={{
              background: flexible ? 'rgba(52,211,153,0.10)' : 'rgba(96,165,250,0.10)',
              color: flexible ? 'var(--profit)' : 'var(--info)',
            }}
          >
            {flexible ? (
              <>
                <IconLockOpen size={10} stroke={2} /> Flexible
              </>
            ) : (
              <>
                <IconLock size={10} stroke={2} /> {lockDays ? `${lockDays}D` : y.lockPeriod}
              </>
            )}
          </span>

          {/* Time left badge (if present) */}
          {timeLeftStr && (
            <span className="text-xs" style={{ color: 'var(--warning)' }}>
              {timeLeftStr}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mt-0.5">
          <Text variant="micro" color="tertiary">
            Staked: {fmtTvl(y.stakedAmt)}
          </Text>
          <Text variant="micro" color="tertiary">·</Text>
          <Text variant="micro" color="tertiary">
            Min ${y.minInvest}
          </Text>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <Text variant="smallSemi" color="profit" numeric>
          {y.apr}% APR
        </Text>
        {/* APY bonus is omitted because blueprint doesn't include apyBonus */}
      </div>
    </button>
  );
};

export default YieldCard;