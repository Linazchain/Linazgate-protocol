import { create } from 'zustand';
import { Asset } from '@/types';

interface AssetState {
  assets: Asset[];
  loading: boolean;
  error: string | null;
  fetchAssets: () => Promise<void>;
  updateAssetBalance: (symbol: string, newBalance: number) => void;
  getAssetBySymbol: (symbol: string) => Asset | undefined;
  getTotalBalance: () => number;
}

export const useAssetStore = create<AssetState>((set, get) => ({
  assets: [],
  loading: false,
  error: null,

  fetchAssets: async () => {
    set({ loading: true });
    try {
      // Mock data – replace with actual API call
      const mockAssets: Asset[] = [
        {
          id: 'btc',
          symbol: 'BTC',
          name: 'Bitcoin',
          icon: '₿',
          balance: 0.15,
          usdValue: 6534.50,
          price: 43563.33,
          change24h: 5.67,
        },
        {
          id: 'eth',
          symbol: 'ETH',
          name: 'Ethereum',
          icon: 'Ξ',
          balance: 2.5,
          usdValue: 5839.18,
          price: 2335.67,
          change24h: -2.34,
        },
        {
          id: 'usdc',
          symbol: 'USDC',
          name: 'USD Coin',
          icon: '$',
          balance: 1200,
          usdValue: 1200.00,
          price: 1.00,
          change24h: 0.01,
        },
        {
          id: 'lnc',
          symbol: 'LNC',
          name: 'Linaz Chain',
          icon: '⚡',
          balance: 5000,
          usdValue: 6150.00,
          price: 1.23,
          change24h: 0.45,
        },
      ];
      set({ assets: mockAssets, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  updateAssetBalance: (symbol, newBalance) => {
    set((state) => ({
      assets: state.assets.map((asset) =>
        asset.symbol === symbol
          ? { ...asset, balance: newBalance, usdValue: newBalance * asset.price }
          : asset
      ),
    }));
  },

  getAssetBySymbol: (symbol) => {
    return get().assets.find((a) => a.symbol === symbol);
  },

  getTotalBalance: () => {
    return get().assets.reduce((sum, asset) => sum + asset.usdValue, 0);
  },
}));
