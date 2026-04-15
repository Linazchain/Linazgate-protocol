
import { create } from 'zustand';
import { MOCK_ASSETS } from '@/lib/mock-data';
import type { Asset } from '@/types/asset';

type CategoryFilter = string;
type SortKey        = 'volume24h' | 'changePct24h' | 'price' | 'name';
type SortDir        = 'asc' | 'desc';

interface MarketState {
  assets:         Asset[];
  isLoading:      boolean;
  searchQuery:    string;
  activeCategory: CategoryFilter;
  sortKey:        SortKey;
  sortDir:        SortDir;
  lastFetched:    number;
  setSearch:      (q: string) => void;
  setCategory:    (c: CategoryFilter) => void;
  setSort:        (key: SortKey, dir: SortDir) => void;
  filteredAssets: () => Asset[];
  refresh:        () => Promise<void>;
}

export const useMarketStore = create<MarketState>((set, get) => ({
  assets:         MOCK_ASSETS,
  isLoading:      false,
  searchQuery:    '',
  activeCategory: 'all',
  sortKey:        'volume24h',
  sortDir:        'desc',
  lastFetched:    0,

  setSearch:   (searchQuery)            => set({ searchQuery }),
  setCategory: (activeCategory)         => set({ activeCategory }),
  setSort:     (sortKey, sortDir)       => set({ sortKey, sortDir }),

  filteredAssets: () => {
    const { assets, searchQuery, activeCategory, sortKey, sortDir } = get();
    let list = [...assets];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(a =>
        a.symbol.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q)
      );
    }
    if (activeCategory && activeCategory !== 'all') {
      list = list.filter(a => a.category === activeCategory);
    }
    list.sort((a, b) => {
      let va: number | string = 0, vb: number | string = 0;
      if (sortKey === 'volume24h')    { va = a.price.volume24h;    vb = b.price.volume24h; }
      if (sortKey === 'changePct24h') { va = a.price.changePct24h; vb = b.price.changePct24h; }
      if (sortKey === 'price')        { va = a.price.current;      vb = b.price.current; }
      if (sortKey === 'name')         { va = a.name;               vb = b.name; }
      if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb as string) : (vb as string).localeCompare(va);
      return sortDir === 'asc' ? (va as number) - (vb as number) : (vb as number) - (va as number);
    });
    return list;
  },

  refresh: async () => {
    const { assets, lastFetched } = get();
    // Throttle — only refetch after 30s
    if (Date.now() - lastFetched < 30000) return;
    set({ isLoading: true });
    try {
      const symbols = assets.map((a: Asset) => a.symbol).join(',');
      const res     = await fetch(`/api/market/prices?symbols=${symbols}`);
      const { data } = await res.json();
      if (data?.length) {
        const liveMap = Object.fromEntries(data.map((d: Asset) => [d.symbol, d.price]));
        const updated = assets.map((a: Asset) => liveMap[a.symbol] ? { ...a, price: liveMap[a.symbol] } : a);
        set({ assets: updated, isLoading: false, lastFetched: Date.now() });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },
}));
