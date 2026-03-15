import { create } from 'zustand';
import type { Portfolio } from '@/types/portfolio';
import { MOCK_PORTFOLIO } from '@/lib/mock-data';

interface PortfolioState {
  portfolio:   Portfolio;
  isLoading:   boolean;
  error:       string | null;
  refresh:     () => Promise<void>;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolio:  MOCK_PORTFOLIO,
  isLoading:  false,
  error:      null,

  refresh: async () => {
    set({ isLoading: true, error: null });
    // Simulate network latency — replace with real API call
    await new Promise(r => setTimeout(r, 600));
    set({ portfolio: MOCK_PORTFOLIO, isLoading: false });
  },
}));
