'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { IconSparkles, IconTrendingUp } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { AssetIcon } from '@/components/patterns/shared';
import type { FeaturedListing } from '@/types/discover';

const fmtTvl = (n: number) =>
  n >= 1e9 ? `$${(n/1e9).toFixed(1)}B` : n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : `$${(n/1e3).toFixed(0)}K`;

interface FeaturedCardProps { listing: FeaturedListing; }

export const FeaturedCard: React.FC<FeaturedCardProps> = ({ listing: l }) => {
  const router = useRouter();
  return (
    <button
      onClick={() => router.push(`/promo/${l.id}`)}
      className="flex-shrink-0 w-64 p-4 rounded-2xl text-left transition-all active:scale-[0.97]"
      style={{
        background:           'rgba(20,20,20,0.70)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border:               '1px solid rgba(255,255,255,0.10)',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <AssetIcon symbol={l.assetSymbol} color={l.assetColor} size="md" />
        <div className="flex gap-1.5">
          {l.isNew && (
            <span className="px-2 py-0.5 rounded-lg text-xs font-semibold flex items-center gap-1"
              style={{ background:'rgba(167,139,250,0.15)', color:'#a78bfa', border:'1px solid rgba(167,139,250,0.25)' }}>
              <IconSparkles size={10} stroke={2}/> New
            </span>
          )}
          {l.isTrending && (
            <span className="px-2 py-0.5 rounded-lg text-xs font-semibold flex items-center gap-1"
              style={{ background:'rgba(52,211,153,0.12)', color:'var(--profit)', border:'1px solid rgba(52,211,153,0.25)' }}>
              <IconTrendingUp size={10} stroke={2}/> Hot
            </span>
          )}
        </div>
      </div>

      <Text variant="smallSemi" color="primary">{l.name}</Text>
      <Spacer size="1" />
      <Text variant="micro" color="tertiary">{l.tagline}</Text>
      <Spacer size="3" />

      <div className="flex items-center justify-between">
        {l.yieldApr ? (
          <div>
            <Text variant="micro" color="tertiary">APR</Text>
            <Text variant="smallSemi" color="profit" numeric>{l.yieldApr}%</Text>
          </div>
        ) : <div />}
        <div className="text-right">
          <Text variant="micro" color="tertiary">TVL</Text>
          <Text variant="smallSemi" color="primary" numeric>{fmtTvl(l.totalValue ?? 0)}</Text>
        </div>
      </div>

      <Spacer size="2" />
      <Text variant="micro" color="tertiary" truncate>🔒 {l.backedBy}</Text>

      <Spacer size="3" />
      <div className="flex items-center justify-between">
        <Text variant="micro" color="tertiary">Min. invest</Text>
        <Text variant="captionMedium" color="primary" numeric>${l.minInvest} USDT</Text>
      </div>
    </button>
  );
};
export default FeaturedCard;
