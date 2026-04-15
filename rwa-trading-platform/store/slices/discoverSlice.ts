
import { create } from 'zustand';
import {
  MOCK_NEWS, MOCK_FEATURED, MOCK_YIELD,
  MOCK_CATEGORIES, MOCK_TRENDING,
} from '@/lib/mock-data/discover';
import type { NewsPost, FeaturedListing, YieldOpportunity, RwaCategory, TrendingAsset, CategoryCard } from '@/types/discover';

export type NewsFilter = 'all' | RwaCategory;

interface DiscoverState {
  news:        NewsPost[];
  featured:    FeaturedListing[];
  yield:       YieldOpportunity[];
  categories:  CategoryCard[];
  trending:    TrendingAsset[];
  newsFilter:  NewsFilter;
  isLoading:   boolean;
  lastFetched: number;
  setNewsFilter: (f: NewsFilter) => void;
  filteredNews:  () => NewsPost[];
  refresh:       () => Promise<void>;
}

export const useDiscoverStore = create<DiscoverState>((set, get) => ({
  news:        MOCK_NEWS,
  featured:    MOCK_FEATURED,
  yield:       MOCK_YIELD,
  categories:  MOCK_CATEGORIES,
  trending:    MOCK_TRENDING,
  newsFilter:  'all',
  isLoading:   false,
  lastFetched: 0,

  setNewsFilter: (newsFilter) => set({ newsFilter }),

  filteredNews: () => {
    const { news, newsFilter } = get();
    if (newsFilter === 'all') return news;
    return news.filter(n => n.category === newsFilter);
  },

  refresh: async () => {
    const { lastFetched } = get();
    if (Date.now() - lastFetched < 300000) return; // 5min throttle
    set({ isLoading: true });
    try {
      const res  = await fetch('/api/news?limit=30');
      const { data, source } = await res.json();
      if (data?.length && source !== 'mock') {
        set({ news: data, isLoading: false, lastFetched: Date.now() });
      } else {
        set({ isLoading: false, lastFetched: Date.now() });
      }
    } catch {
      set({ isLoading: false });
    }
  },
}));
