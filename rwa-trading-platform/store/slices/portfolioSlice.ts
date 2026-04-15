
import { create } from 'zustand';
import { MOCK_PORTFOLIO } from '@/lib/mock-data';

interface PortfolioState {
  portfolio:  typeof MOCK_PORTFOLIO;
  isLoading:  boolean;
  error:      string | null;
  refresh:    (address?: string) => Promise<void>;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolio:  MOCK_PORTFOLIO,
  isLoading:  false,
  error:      null,

  refresh: async (address?: string) => {
    set({ isLoading: true, error: null });
    try {
      // Phase 8C: read from chain balances
      // const balances = await getAllTokenBalances(address, chainId);
      // const total = balances.reduce((sum, b) => sum + (b.usdValue ?? 0), 0);
      // set({ portfolio: { ...MOCK_PORTFOLIO, totalValueUsdt: total, balances }, isLoading: false });
      await new Promise(r => setTimeout(r, 300));
      set({ portfolio: MOCK_PORTFOLIO, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: (err as Error).message });
    }
  },
}));
