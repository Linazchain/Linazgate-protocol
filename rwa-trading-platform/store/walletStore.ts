import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WalletConnection } from '@/types';

interface WalletState extends WalletConnection {
  connecting: boolean;
  error: string | null;
  connect: (type: WalletConnection['walletType']) => Promise<void>;
  disconnect: () => void;
  switchNetwork: (network: string) => Promise<void>;
  setAddress: (address: string) => void;
  setNetwork: (network: string) => void;
  setChainId: (chainId: number) => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      connected: false,
      connecting: false,
      error: null,
      address: undefined,
      network: undefined,
      walletType: undefined,
      chainId: undefined,

      connect: async (type) => {
        set({ connecting: true, error: null });
        try {
          // Placeholder for actual wallet connection logic
          // This will be replaced with ethers.js implementation
          console.log('Connecting with', type);
          // Simulate success
          set({
            connected: true,
            walletType: type,
            address: '0x1234...5678',
            network: 'Ethereum Mainnet',
            chainId: 1,
            connecting: false,
          });
        } catch (error) {
          set({ error: (error as Error).message, connecting: false });
        }
      },

      disconnect: () => {
        set({
          connected: false,
          address: undefined,
          network: undefined,
          walletType: undefined,
          chainId: undefined,
        });
      },

      switchNetwork: async (network) => {
        set({ connecting: true });
        try {
          // Placeholder for network switch
          console.log('Switching to', network);
          set({ network, connecting: false });
        } catch (error) {
          set({ error: (error as Error).message, connecting: false });
        }
      },

      setAddress: (address) => set({ address }),
      setNetwork: (network) => set({ network }),
      setChainId: (chainId) => set({ chainId }),
    }),
    {
      name: 'wallet-storage',
      partialize: (state) => ({
        // Only persist these fields
        connected: state.connected,
        address: state.address,
        network: state.network,
        walletType: state.walletType,
        chainId: state.chainId,
      }),
    }
  )
);
