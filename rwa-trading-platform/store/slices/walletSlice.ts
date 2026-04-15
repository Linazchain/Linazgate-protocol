
import { create } from 'zustand';
import { MOCK_TRANSACTIONS, MOCK_POSITIONS } from '@/lib/mock-data/wallet';
import type { Transaction, Position } from '@/types/wallet';

interface WalletState {
  transactions: Transaction[];
  positions:    Position[];
  isLoading:    boolean;
  error:        string | null;
  refresh:      (address?: string) => Promise<void>;
}

export const useWalletStore = create<WalletState>((set) => ({
  transactions: MOCK_TRANSACTIONS,
  positions:    MOCK_POSITIONS,
  isLoading:    false,
  error:        null,

  refresh: async (address?: string) => {
    set({ isLoading: true, error: null });
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? '';
      if (address && backendUrl) {
        const res    = await fetch(`${backendUrl}/api/trades?userAddress=${address}&limit=50`);
        const trades = await res.json();
        if (Array.isArray(trades) && trades.length > 0) {
          // Map backend trades to Transaction type
          const txs: Transaction[] = trades.map((t: any) => ({
            id:        t.id,
            type:      'trade' as const,
            status:    t.status ?? 'completed',
            assetId:   t.assetAddress,
            symbol:    t.asset?.symbol ?? 'UNKNOWN',
            amount:    t.amountIn,
            valueUsdt: t.amountIn,
            fee:       t.fee ?? 0,
            timestamp: new Date(t.timestamp).getTime(),
            txHash:    t.txHash,
          }));
          set({ transactions: txs, isLoading: false });
          return;
        }
      }
      // Fallback to mock
      set({ transactions: MOCK_TRANSACTIONS, positions: MOCK_POSITIONS, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: (err as Error).message, transactions: MOCK_TRANSACTIONS, positions: MOCK_POSITIONS });
    }
  },
}));
