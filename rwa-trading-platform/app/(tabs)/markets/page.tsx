
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@tabler/icons-react";
import { SearchBar, CategoryTabs, SortBar, AssetListItem } from "@/components/patterns/markets";
import { SkeletonAssetRow }  from "@/components/ui/Skeleton";
import { EmptyState }        from "@/components/ui/EmptyState";
import { useMarketStore }    from "@/store";
import type { Asset }        from "@/types/asset";
import type { CategoryFilter } from "@/components/patterns/markets/CategoryTabs";
import type { SortField, SortDir } from "@/components/patterns/markets/SortBar";

export default function MarketsPage() {
  const router = useRouter();
  const {
    isLoading, searchQuery, activeCategory,
    sortKey, sortDir, setSearch, setCategory,
    setSort, filteredAssets, refresh,
  } = useMarketStore();

  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // Fetch live prices on mount
  useEffect(() => { refresh(); }, []);

  const assets = filteredAssets();
  const toggleFav = (id: string) =>
    setFavorites(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div>
      <div className="pt-3 pb-1">
        <SearchBar value={searchQuery} onChange={setSearch} />
      </div>
      <CategoryTabs active={activeCategory as CategoryFilter} onChange={c => setCategory(c)} />
      <SortBar
        field={sortKey as SortField} dir={sortDir as SortDir}
        count={assets.length}
        onChange={(f, d) => setSort(f as any, d)}
      />
      {isLoading
        ? Array.from({ length: 8 }).map((_, i) => <SkeletonAssetRow key={i} />)
        : assets.length === 0
          ? <EmptyState
              icon={<IconSearch size={28} stroke={1.5}/>}
              title="No assets found"
              description={searchQuery ? `No results for "${searchQuery}"` : "No assets in this category"}
              action={searchQuery ? { label:"Clear search", onClick:() => setSearch("") } : undefined}
            />
          : assets.map(a => (
              <AssetListItem key={a.id} asset={a}
                onPress={(a: Asset) => router.push(`/asset/${a.id}`)}
                isFavorite={favorites.has(a.id)} onFavorite={toggleFav}
              />
            ))
      }
    </div>
  );
}
