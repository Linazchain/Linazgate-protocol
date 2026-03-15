'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { IconChevronRight } from '@tabler/icons-react';
import { Text, Divider } from '@/components/primitives';
import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { MarketRow } from './MarketRow';
import { useMarketStore } from '@/store';
import type { Asset } from '@/types/asset';

type Category = 'all'|'crypto'|'estate'|'commodity'|'bond'|'equity';
const TABS: { id: Category; label: string }[] = [
  { id: 'all',       label: 'All'         },
  { id: 'crypto',    label: 'Crypto'      },
  { id: 'estate',    label: 'Real Estate' },
  { id: 'commodity', label: 'Commodity'   },
  { id: 'bond',      label: 'Bonds'       },
];

interface MarketSectionProps { onAssetPress: (asset: Asset) => void; }

export const MarketSection: React.FC<MarketSectionProps> = ({ onAssetPress }) => {
  const router = useRouter();
  const { isLoading, activeCategory, setCategory, filteredAssets } = useMarketStore();
  const assets = filteredAssets().slice(0, 6);

  return (
    <div>
      <div className="flex items-center justify-between px-4 pt-5 pb-2">
        <Text variant="title" color="primary">Markets</Text>
        <button
          onClick={() => router.push('/markets')}
          className="w-8 h-8 flex items-center justify-center rounded-lg"
          style={{ color: 'var(--text-muted)' }}
          aria-label="View all markets"
        >
          <IconChevronRight size={16} stroke={1.75} />
        </button>
      </div>

      <div className="flex gap-1.5 px-4 pb-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {TABS.map(tab => {
          const active = activeCategory === tab.id;
          return (
            <button key={tab.id} onClick={() => setCategory(tab.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all"
              style={{
                background:  active ? 'rgba(255,255,255,0.10)' : 'transparent',
                color:       active ? 'var(--text-primary)'    : 'var(--text-muted)',
                border:      `1px solid ${active ? 'rgba(255,255,255,0.20)' : 'transparent'}`,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <Divider strength="subtle" />

      {isLoading
        ? Array.from({ length: 5 }).map((_, i) => <SkeletonAssetRow key={i} />)
        : assets.map(asset => <MarketRow key={asset.id} asset={asset} onPress={onAssetPress} />)
      }

      <button
        onClick={() => router.push('/markets')}
        className="w-full py-4 flex items-center justify-center gap-1"
        style={{ color: 'var(--text-muted)' }}
        aria-label="View all markets"
      >
        <Text variant="smallMedium" color="tertiary">View all markets</Text>
        <IconChevronRight size={14} stroke={1.75} />
      </button>
    </div>
  );
};
export default MarketSection;
