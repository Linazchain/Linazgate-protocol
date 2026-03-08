'use client';
import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { MarketHeader } from '@/components/markets/MarketHeader';
import { SearchBar } from '@/components/markets/SearchBar';
import { MarketFilters, FilterState, defaultFilters } from '@/components/markets/MarketFilters';
import { AssetRow } from '@/components/markets/AssetRow';
import { AssetCard } from '@/components/markets/AssetCard';
import { LayoutList, LayoutGrid } from 'lucide-react';
import type { NavTab } from '@/components/layout/BottomNav';
import type { Asset } from '@/components/home/AssetListItem';
import { MOCK_ASSETS as ALL_ASSETS } from '@/lib/mock-data';


export default function MarketsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NavTab>('markets');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [favorites, setFavorites] = useState<string[]>(['btc', 'reta']);

  const filtered = useMemo(() => {
    let list = ALL_ASSETS.map(a => ({ ...a, isFavorite: favorites.includes(a.id) }));
    if (query) list = list.filter(a =>
      a.symbol.toLowerCase().includes(query.toLowerCase()) ||
      a.name.toLowerCase().includes(query.toLowerCase())
    );
    if (filters.onlyGainers) list = list.filter(a => a.change24h > 0);
    if (filters.category.length) list = list.filter(a => filters.category.includes(a.category ?? ''));
    list.sort((a, b) => {
      const dir = filters.order === 'desc' ? -1 : 1;
      if (filters.sort === 'change')  return dir * (a.change24h - b.change24h);
      if (filters.sort === 'price')   return dir * (a.price - b.price);
      if (filters.sort === 'name')    return dir * a.symbol.localeCompare(b.symbol);
      return dir * ((a.volume24h ?? 0) - (b.volume24h ?? 0));
    });
    return list;
  }, [query, filters, favorites]);

  const activeFilterCount = (filters.category.length > 0 ? 1 : 0) + (filters.onlyGainers ? 1 : 0) + (filters.sort !== 'volume' ? 1 : 0);

  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <MarketHeader />
      <SearchBar
        value={query}
        onChange={setQuery}
        onFilterOpen={() => setFiltersOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* View toggle */}
      <div className="flex items-center justify-between px-4 pb-2">
        <p className="text-xs text-charcoal-500">{filtered.length} assets</p>
        <div className="flex items-center gap-1 bg-midnight-800 rounded-xl p-1 border border-midnight-700">
          {(['list', 'grid'] as const).map(mode => (
            <button key={mode} onClick={() => setViewMode(mode)}
              className={`p-1.5 rounded-lg transition-all ${viewMode === mode ? 'bg-sage-500/20 text-sage-400' : 'text-charcoal-600 hover:text-charcoal-400'}`}>
              {mode === 'list' ? <LayoutList className="w-3.5 h-3.5" /> : <LayoutGrid className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      {/* Asset list/grid */}
      {viewMode === 'list' ? (
        <div className="divide-y divide-midnight-800/60">
          {filtered.map((asset, i) => (
            <AssetRow key={asset.id} asset={asset} rank={i + 1}
              onPress={a => router.push(`/asset/${a.id}`)}
              onFavoriteToggle={id => setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id])}
              showVolume />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4">
          {filtered.map(asset => (
            <AssetCard key={asset.id} asset={asset} onPress={a => router.push(`/asset/${a.id}`)} />
          ))}
        </div>
      )}

      <MarketFilters open={filtersOpen} onClose={() => setFiltersOpen(false)} filters={filters} onApply={setFilters} />
    </PageWrapper>
  );
}
