import { create } from 'zustand';
import { MOCK_PORTFOLIO } from '@/lib/mock-data';

interface PortfolioState {
  portfolio:  typeof MOCK_PORTFOLIO;
  isLoading:  boolean;
  error:      string | null;
  refresh:    () => Promise<void>;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolio:  MOCK_PORTFOLIO,
  isLoading:  false,
  error:      null,

  refresh: async () => {
    set({ isLoading: true, error: null });
    try {
      await new Promise(r => setTimeout(r, 600));
      set({ portfolio: MOCK_PORTFOLIO, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: (err as Error).message });
    }
  },
}));
