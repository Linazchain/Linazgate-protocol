import { create } from 'zustand';
import { Transaction } from '@/types';

interface TransactionState {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  filters: {
    type: string | null;
    asset: string | null;
    status: string | null;
    dateRange: { from?: number; to?: number } | null;
  };
  fetchTransactions: () => Promise<void>;
  addTransaction: (tx: Transaction) => void;
  setFilter: (key: string, value: any) => void;
  clearFilters: () => void;
  getFilteredTransactions: () => Transaction[];
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  loading: false,
  error: null,
  filters: {
    type: null,
    asset: null,
    status: null,
    dateRange: null,
  },

  fetchTransactions: async () => {
    set({ loading: true });
    try {
      // Mock data
      const now = Date.now();
      const mockTransactions: Transaction[] = [
        {
          id: 'tx1',
          type: 'deposit',
          asset: 'BTC',
          amount: 0.05,
          usdValue: 2178.17,
          status: 'completed',
          timestamp: now - 86400000, // yesterday
          txHash: '0xabc...123',
        },
        {
          id: 'tx2',
          type: 'withdrawal',
          asset: 'ETH',
          amount: 0.5,
          usdValue: 1167.84,
          status: 'processing',
          timestamp: now - 43200000, // 12 hours ago
        },
        {
          id: 'tx3',
          type: 'trade',
          asset: 'BTC',
          amount: 0.01,
          usdValue: 435.63,
          status: 'completed',
          timestamp: now - 7200000, // 2 hours ago
        },
      ];
      set({ transactions: mockTransactions, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  addTransaction: (tx) => {
    set((state) => ({
      transactions: [tx, ...state.transactions],
    }));
  },

  setFilter: (key, value) => {
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    }));
  },

  clearFilters: () => {
    set({
      filters: {
        type: null,
        asset: null,
        status: null,
        dateRange: null,
      },
    });
  },

  getFilteredTransactions: () => {
    const { transactions, filters } = get();
    return transactions.filter((tx) => {
      if (filters.type && tx.type !== filters.type) return false;
      if (filters.asset && tx.asset !== filters.asset) return false;
      if (filters.status && tx.status !== filters.status) return false;
      if (filters.dateRange) {
        if (filters.dateRange.from && tx.timestamp < filters.dateRange.from) return false;
        if (filters.dateRange.to && tx.timestamp > filters.dateRange.to) return false;
      }
      return true;
    });
  },
}));
