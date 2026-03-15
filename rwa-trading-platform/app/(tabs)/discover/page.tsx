'use client';
/**
 * Discover Screen
 *
 * Sections (all data from useDiscoverStore → mock → Phase 8: real APIs):
 *   1. Featured RWA listings   — horizontal scroll cards
 *   2. Yield opportunities     — staking/earn rows
 *   3. Trending assets         — ranked movers this week
 *   4. Category explorer       — 2-column grid
 *   5. RWA News Feed           — X-style posts, filterable by category
 *
 * Principle 8: Screen = layout only. Zero business logic.
 * Phase 8 API sources:
 *   - News:     lib/api/news.ts      (CoinDesk, The Block, RWA.xyz, Reuters)
 *   - Prices:   lib/api/coingecko.ts (trending, price changes)
 *   - Yield:    lib/api/binance.ts   (staking, flexible earn)
 */
import React from 'react';
import {
  FeaturedCard, YieldCard, CategoryGrid,
  TrendingRow, NewsCard, NewsFilterBar,
} from '@/components/patterns/discover';
import { Text, Spacer, Divider } from '@/components/primitives';
import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { useDiscoverStore } from '@/store';

export default function DiscoverPage() {
  const {
    featured, yield: yieldOps, categories,
    trending, newsFilter, setNewsFilter,
    filteredNews, isLoading,
  } = useDiscoverStore();

  const news = filteredNews();

  return (
    <div>
      {/* ── 1. Featured listings ── */}
      <div className="pt-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <Text variant="title" color="primary">Featured</Text>
        </div>
        <div className="flex gap-3 px-4 pb-2 overflow-x-auto" style={{ scrollbarWidth:'none' }}>
          {featured.map(l => <FeaturedCard key={l.id} listing={l} />)}
        </div>
      </div>

      <Spacer size="5" />
      <Divider strength="subtle" />

      {/* ── 2. Yield opportunities ── */}
      <div className="pt-4">
        <div className="flex items-center justify-between px-4 mb-1">
          <Text variant="title" color="primary">Earn</Text>
          <Text variant="caption" color="tertiary">Staking & flexible yield</Text>
        </div>
        {yieldOps.map(y => <YieldCard key={y.id} opportunity={y} />)}
      </div>

      <Spacer size="5" />
      <Divider strength="subtle" />

      {/* ── 3. Trending assets ── */}
      <div className="pt-4">
        <div className="px-4 mb-1">
          <Text variant="title" color="primary">Trending</Text>
          <Text variant="caption" color="tertiary">Top movers this week</Text>
        </div>
        <Spacer size="2" />
        {trending.map((a, i) => <TrendingRow key={a.assetId} asset={a} rank={i + 1} />)}
      </div>

      <Spacer size="5" />
      <Divider strength="subtle" />

      {/* ── 4. Category explorer ── */}
      <div className="pt-4">
        <div className="px-4 mb-3">
          <Text variant="title" color="primary">Categories</Text>
        </div>
        <CategoryGrid categories={categories} />
      </div>

      <Spacer size="5" />
      <Divider strength="subtle" />

      {/* ── 5. RWA News Feed ── */}
      <div className="pt-4">
        <div className="px-4 mb-2">
          <Text variant="title" color="primary">RWA News</Text>
          <Text variant="caption" color="tertiary">
            Strictly real-world asset coverage
          </Text>
        </div>

        {/* Category filter — reads/writes discoverStore.newsFilter */}
        <NewsFilterBar active={newsFilter} onChange={setNewsFilter} />
        <Spacer size="1" />

        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonAssetRow key={i} />)
          : news.map(post => <NewsCard key={post.id} post={post} />)
        }
      </div>

      <Spacer size="4" />
    </div>
  );
}
