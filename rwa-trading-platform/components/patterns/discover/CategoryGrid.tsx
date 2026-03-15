'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Text } from '@/components/primitives';
import { ChangeIndicator } from '@/components/patterns/shared';
import type { CategoryCard } from '@/types/discover';

const fmtTvl = (n: number) =>
  n >= 1e9 ? `$${(n/1e9).toFixed(1)}B` : `$${(n/1e6).toFixed(0)}M`;

interface CategoryGridProps { categories: CategoryCard[]; }

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories }) => {
  const router = useRouter();
  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => router.push(`/markets?category=${cat.id}`)}
          className="p-3.5 rounded-2xl text-left transition-all active:scale-[0.97]"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border:     `1px solid ${cat.color}28`,
          }}
        >
          {/* Color bar */}
          <div className="w-8 h-1 rounded-full mb-3"
            style={{ background: cat.color }} />

          <Text variant="smallSemi" color="primary">{cat.label}</Text>
          <Text variant="micro" color="tertiary" truncate>{cat.description}</Text>

          <div className="flex items-center justify-between mt-2.5">
            <Text variant="micro" color="tertiary" numeric>{fmtTvl(cat.totalTvl)} TVL</Text>
            <ChangeIndicator value={cat.change7d} size="sm" />
          </div>
          <Text variant="micro" color="tertiary" numeric className="mt-1">
            {cat.assetCount} assets
          </Text>
        </button>
      ))}
    </div>
  );
};
export default CategoryGrid;
