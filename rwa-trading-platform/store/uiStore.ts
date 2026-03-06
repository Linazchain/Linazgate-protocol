import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserPreferences } from '@/types';

interface UIState extends UserPreferences {
  toggleBalanceVisibility: () => void;
  setHideSmallBalances: (hide: boolean) => void;
  setDefaultWallet: (wallet: 'spot' | 'funding') => void;
  toggleNotification: (key: keyof UserPreferences['transactionNotifications']) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      hideSmallBalances: false,
      defaultWallet: 'spot',
      transactionNotifications: {
        deposit: true,
        withdrawal: true,
        trade: true,
        lowBalance: true,
      },
      balanceVisible: true,

      toggleBalanceVisibility: () =>
        set((state) => ({ balanceVisible: !state.balanceVisible })),

      setHideSmallBalances: (hide) => set({ hideSmallBalances: hide }),

      setDefaultWallet: (wallet) => set({ defaultWallet: wallet }),

      toggleNotification: (key) =>
        set((state) => ({
          transactionNotifications: {
            ...state.transactionNotifications,
            [key]: !state.transactionNotifications[key],
          },
        })),
    }),
    {
      name: 'ui-preferences',
    }
  )
);
