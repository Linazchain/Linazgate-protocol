import { create } from 'zustand';
import type { Asset } from '@/types/asset';
import { MOCK_ASSETS } from '@/lib/mock-data';

type SortKey = 'name' | 'price' | 'change' | 'volume';
type SortDir = 'asc' | 'desc';

interface MarketState {
  assets:        Asset[];
  isLoading:     boolean;
  error:         string | null;
  searchQuery:   string;
  activeCategory: string;
  sortKey:       SortKey;
  sortDir:       SortDir;

  setSearch:   (q: string) => void;
  setCategory: (c: string) => void;
  setSort:     (key: SortKey, dir?: SortDir) => void;
  refresh:     () => Promise<void>;

  // Derived — computed from assets + filters
  filteredAssets: () => Asset[];
}

export const useMarketStore = create<MarketState>((set, get) => ({
  assets:         MOCK_ASSETS,
  isLoading:      false,
  error:          null,
  searchQuery:    '',
  activeCategory: 'all',
  sortKey:        'volume',
  sortDir:        'desc',

  setSearch:   (q) => set({ searchQuery: q }),
  setCategory: (c) => set({ activeCategory: c }),
  setSort:     (key, dir) => set(s => ({
    sortKey: key,
    sortDir: dir ?? (s.sortKey === key && s.sortDir === 'desc' ? 'asc' : 'desc'),
  })),

  refresh: async () => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 400));
    set({ assets: MOCK_ASSETS, isLoading: false });
  },

  filteredAssets: () => {
    const { assets, searchQuery, activeCategory, sortKey, sortDir } = get();
    let result = [...assets];

    if (activeCategory !== 'all') {
      result = result.filter(a => a.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.symbol.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      let av = 0, bv = 0;
      if (sortKey === 'name')   { av = a.name.localeCompare(b.name); return sortDir === 'asc' ? av : -av; }
      if (sortKey === 'price')  { av = a.price.current;  bv = b.price.current;  }
      if (sortKey === 'change') { av = a.price.changePct24h; bv = b.price.changePct24h; }
      if (sortKey === 'volume') { av = a.price.volume24h;   bv = b.price.volume24h;     }
      return sortDir === 'asc' ? av - bv : bv - av;
    });

    return result;
  },
}));
