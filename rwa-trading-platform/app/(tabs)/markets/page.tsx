'use client';
/**
 * Markets Screen
 *
 * ALL state lives in useMarketStore:
 *   - assets, isLoading        → from store
 *   - searchQuery              → store.setSearch
 *   - activeCategory           → store.setCategory
 *   - sortKey, sortDir         → store.setSort
 *   - filteredAssets()         → derived in store
 *
 * Favorites are the only local state — they will move to
 * a userStore in Phase 8 when user profiles are built.
 *
 * Principle 8: Screen reads from store. Store reads from API.
 *   The screen has zero business logic.
 */
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { IconSearch } from '@tabler/icons-react';
import {
  SearchBar, CategoryTabs, SortBar, AssetListItem,
} from '@/components/patterns/markets';
import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { EmptyState }       from '@/components/ui/EmptyState';
import { useMarketStore }   from '@/store';
import type { Asset }       from '@/types/asset';
import type { CategoryFilter, SortField, SortDir } from '@/components/patterns/markets';

export default function MarketsPage() {
  const router = useRouter();

  // ── All filter/sort state from store ──────────────────────────────────
  const {
    isLoading,
    searchQuery,
    activeCategory,
    sortKey,
    sortDir,
    setSearch,
    setCategory,
    setSort,
    filteredAssets,
  } = useMarketStore();

  const assets = filteredAssets();

  // ── Favorites — moves to userStore in Phase 8 ─────────────────────────
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const toggleFav = (id: string) =>
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handlePress = (asset: Asset) => router.push(`/asset/${asset.id}`);

  // SortBar expects SortField which matches store's SortKey exactly
  const handleSort = (f: SortField, d: SortDir) => setSort(f, d);

  return (
    <div>
      {/* Search — writes to store.searchQuery */}
      <div className="pt-3 pb-1">
        <SearchBar
          value={searchQuery}
          onChange={setSearch}
        />
      </div>

      {/* Category tabs — writes to store.activeCategory */}
      <CategoryTabs
        active={activeCategory as CategoryFilter}
        onChange={c => setCategory(c)}
      />

      {/* Sort + count — writes to store.sortKey + store.sortDir */}
      <SortBar
        field={sortKey as SortField}
        dir={sortDir as SortDir}
        count={assets.length}
        onChange={handleSort}
      />

      {/* Asset list — reads from store.filteredAssets() */}
      {isLoading
        ? Array.from({ length: 8 }).map((_, i) => <SkeletonAssetRow key={i} />)
        : assets.length === 0
          ? (
            <EmptyState
              icon={<IconSearch size={28} stroke={1.5} />}
              title="No assets found"
              description={
                searchQuery
                  ? `No results for "${searchQuery}"`
                  : 'No assets in this category yet'
              }
              action={searchQuery
                ? { label: 'Clear search', onClick: () => setSearch('') }
                : undefined
              }
            />
          )
          : assets.map(asset => (
            <AssetListItem
              key={asset.id}
              asset={asset}
              onPress={handlePress}
              isFavorite={favorites.has(asset.id)}
              onFavorite={toggleFav}
            />
          ))
      }
    </div>
  );
}
