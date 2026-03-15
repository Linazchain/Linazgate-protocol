'use client';
import React from 'react';
import { Text } from '@/components/primitives';
import { formatPrice } from '@/components/patterns/shared/PriceLabel';
import type { Asset } from '@/types/asset';

interface StatsGridProps { asset: Asset; }

const fmtLarge = (n: number) =>
  n >= 1e12 ? `$${(n/1e12).toFixed(2)}T`
: n >= 1e9  ? `$${(n/1e9).toFixed(2)}B`
: n >= 1e6  ? `$${(n/1e6).toFixed(2)}M`
:             `$${(n/1e3).toFixed(0)}K`;

export const StatsGrid: React.FC<StatsGridProps> = ({ asset }) => {
  const stats = [
    { label: '24h High',   value: `$${formatPrice(asset.price.high24h)}` },
    { label: '24h Low',    value: `$${formatPrice(asset.price.low24h)}`  },
    { label: '24h Volume', value: fmtLarge(asset.price.volume24h)        },
    { label: 'Market Cap', value: asset.price.marketCap ? fmtLarge(asset.price.marketCap) : '—' },
    { label: 'Open',       value: `$${formatPrice(asset.price.open24h)}` },
    { label: 'Liquidity',  value: asset.liquidity.charAt(0).toUpperCase() + asset.liquidity.slice(1) },
  ];

  return (
    <div className="px-4">
      <Text variant="title" color="primary" className="mb-3">Statistics</Text>
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(255,255,255,0.08)' }}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="flex items-center justify-between px-4 py-3"
            style={{
              borderBottom: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent',
            }}
          >
            <Text variant="small" color="tertiary">{s.label}</Text>
            <Text variant="smallSemi" color="primary" numeric>{s.value}</Text>
          </div>
        ))}
      </div>
    </div>
  );
};
export default StatsGrid;
