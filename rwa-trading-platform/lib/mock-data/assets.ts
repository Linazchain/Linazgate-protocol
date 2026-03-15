import type { Asset } from '@/types/asset';

export const MOCK_ASSETS: Asset[] = [
  {
    id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin',
    iconSymbol: 'BTC', iconColor: '#f7931a',
    category: 'crypto', status: 'active', liquidity: 'high',
    price: { current: 67842.50, change24h: 1623.30, changePct24h: 2.46, open24h: 66219.20, high24h: 68100, low24h: 65800, volume24h: 28400000000, marketCap: 1330000000000, updatedAt: Date.now() },
  },
  {
    id: 'ethereum', symbol: 'ETH', name: 'Ethereum',
    iconSymbol: 'ETH', iconColor: '#627eea',
    category: 'crypto', status: 'active', liquidity: 'high',
    price: { current: 3541.20, change24h: -70.80, changePct24h: -1.96, open24h: 3612.00, high24h: 3640, low24h: 3510, volume24h: 14200000000, marketCap: 425000000000, updatedAt: Date.now() },
  },
  {
    id: 'gold', symbol: 'XAU', name: 'Gold',
    iconSymbol: 'XAU', iconColor: '#f59e0b',
    category: 'commodity', status: 'active', liquidity: 'high',
    price: { current: 2318.40, change24h: 20.50, changePct24h: 0.89, open24h: 2297.90, high24h: 2325, low24h: 2298, volume24h: 890000000, updatedAt: Date.now() },
  },
  {
    id: 'dubai-re', symbol: 'DXB1', name: 'Dubai Real Estate',
    iconSymbol: 'DXB', iconColor: '#34d399',
    category: 'estate', status: 'active', liquidity: 'medium',
    price: { current: 1420.00, change24h: 14.20, changePct24h: 1.01, open24h: 1405.80, high24h: 1430, low24h: 1408, volume24h: 12000000, updatedAt: Date.now() },
  },
  {
    id: 'tbill', symbol: 'TBILL', name: 'US Treasury Bill',
    iconSymbol: 'TBL', iconColor: '#a78bfa',
    category: 'bond', status: 'active', liquidity: 'high',
    price: { current: 98.75, change24h: 0.12, changePct24h: 0.12, open24h: 98.63, high24h: 98.80, low24h: 98.60, volume24h: 500000000, updatedAt: Date.now() },
  },
  {
    id: 'silver', symbol: 'XAG', name: 'Silver',
    iconSymbol: 'XAG', iconColor: '#9ca3af',
    category: 'commodity', status: 'active', liquidity: 'high',
    price: { current: 27.84, change24h: -0.32, changePct24h: -1.14, open24h: 28.16, high24h: 28.20, low24h: 27.70, volume24h: 340000000, updatedAt: Date.now() },
  },
  {
    id: 'london-re', symbol: 'LON1', name: 'London Real Estate',
    iconSymbol: 'LON', iconColor: '#34d399',
    category: 'estate', status: 'active', liquidity: 'medium',
    price: { current: 2840.00, change24h: -28.40, changePct24h: -0.99, open24h: 2868.40, high24h: 2880, low24h: 2830, volume24h: 8000000, updatedAt: Date.now() },
  },
  {
    id: 'apple', symbol: 'AAPL', name: 'Apple Inc.',
    iconSymbol: 'APL', iconColor: '#9ca3af',
    category: 'equity', status: 'active', liquidity: 'high',
    price: { current: 189.30, change24h: 2.10, changePct24h: 1.12, open24h: 187.20, high24h: 190.50, low24h: 187.20, volume24h: 4200000000, updatedAt: Date.now() },
  },
];

export const FEATURED_ASSETS = MOCK_ASSETS.slice(0, 4);
export const getAssetById = (id: string) => MOCK_ASSETS.find(a => a.id === id);
