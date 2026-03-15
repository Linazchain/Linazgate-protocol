import { create } from 'zustand';
import type { Transaction, WalletPosition, TxFilter } from '@/types/wallet';
import { MOCK_TRANSACTIONS, MOCK_POSITIONS } from '@/lib/mock-data/wallet';

interface WalletState {
  transactions:   Transaction[];
  positions:      WalletPosition[];
  txFilter:       TxFilter;
  isLoading:      boolean;
  setTxFilter:    (f: TxFilter) => void;
  filteredTx:     () => Transaction[];
  refresh:        () => Promise<void>;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  transactions: MOCK_TRANSACTIONS,
  positions:    MOCK_POSITIONS,
  txFilter:     'all',
  isLoading:    false,

  setTxFilter: (txFilter) => set({ txFilter }),

  filteredTx: () => {
    const { transactions, txFilter } = get();
    if (txFilter === 'all') return transactions;
    return transactions.filter(t => t.type === txFilter);
  },

  refresh: async () => {
    set({ isLoading: true });
    await new Promise(r => setTimeout(r, 500));
    set({ transactions: MOCK_TRANSACTIONS, positions: MOCK_POSITIONS, isLoading: false });
  },
}));
