/**
 * Discover store — news, featured, yield, categories, trending.
 *
 * Principle 8: Components read from here. Never from API directly.
 * Phase 8: replace refresh() with real API calls to
 *   lib/api/news.ts, lib/api/coingecko.ts, lib/api/binance.ts
 */
import { create } from 'zustand';
import type {
  NewsPost, FeaturedListing, YieldOpportunity,
  CategoryCard, TrendingAsset, RwaCategory,
} from '@/types/discover';
import {
  MOCK_NEWS, MOCK_FEATURED, MOCK_YIELD,
  MOCK_CATEGORIES, MOCK_TRENDING,
} from '@/lib/mock-data/discover';

export type NewsFilter = 'all' | RwaCategory;

interface DiscoverState {
  news:        NewsPost[];
  featured:    FeaturedListing[];
  yield:       YieldOpportunity[];
  categories:  CategoryCard[];
  trending:    TrendingAsset[];
  newsFilter:  NewsFilter;
  isLoading:   boolean;

  setNewsFilter: (f: NewsFilter) => void;
  filteredNews:  () => NewsPost[];
  refresh:       () => Promise<void>;
}

export const useDiscoverStore = create<DiscoverState>((set, get) => ({
  news:       MOCK_NEWS,
  featured:   MOCK_FEATURED,
  yield:      MOCK_YIELD,
  categories: MOCK_CATEGORIES,
  trending:   MOCK_TRENDING,
  newsFilter: 'all',
  isLoading:  false,

  setNewsFilter: (newsFilter) => set({ newsFilter }),

  filteredNews: () => {
    const { news, newsFilter } = get();
    if (newsFilter === 'all') return news;
    return news.filter(n => n.category === newsFilter);
  },

  refresh: async () => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 500));
    set({
      news: MOCK_NEWS, featured: MOCK_FEATURED,
      yield: MOCK_YIELD, categories: MOCK_CATEGORIES,
      trending: MOCK_TRENDING, isLoading: false,
    });
  },
}));
