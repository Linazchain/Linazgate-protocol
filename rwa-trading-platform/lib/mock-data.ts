import tokens from '@/design-system/tailwind-tokens';

// Asset brand colors — intentionally outside the Silver Sage design system
// These represent real-world brand/asset identities
const ASSET_COLORS = {
  BTC:  '#F7931A',
  ETH:  '#627EEA',
  BNB:  '#F3BA2F',
  RETA: '#10b981',
  GLDT: '#f59e0b',
  TBND: '#3b82f6',
  SPX:  '#8b5cf6',
  OILT: '#6b7280',
  ARTF: '#ec4899',
  CRBN: '#14b8a6',
} as const;

export const MOCK_ASSETS = [
  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',              iconBg: ASSET_COLORS.BTC,  iconText: '₿',  price: 67240,   fiatPrice: 67240,   change24h: 1.83,  volume24h: 42_800_000_000, category: 'crypto'    },
  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',             iconBg: ASSET_COLORS.ETH,  iconText: 'Ξ',  price: 3518.90, fiatPrice: 3518.90, change24h: -0.72, volume24h: 18_200_000_000, category: 'crypto'    },
  { id: 'bnb',  symbol: 'BNB',  name: 'BNB Chain',            iconBg: ASSET_COLORS.BNB,  iconText: 'B',  price: 412.30,  fiatPrice: 412.30,  change24h: 2.14,  volume24h: 1_400_000_000,  category: 'crypto'    },
  { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A',  iconBg: ASSET_COLORS.RETA, iconText: 'RE', price: 2.847,   fiatPrice: 2.847,   change24h: 5.32,  volume24h: 84_000_000,     category: 'estate'    },
  { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',           iconBg: ASSET_COLORS.GLDT, iconText: 'Au', price: 1924.6,  fiatPrice: 1924.6,  change24h: 0.91,  volume24h: 620_000_000,    category: 'commodity' },
  { id: 'tbnd', symbol: 'TBND', name: 'Treasury Bond Token',  iconBg: ASSET_COLORS.TBND, iconText: 'TB', price: 98.24,   fiatPrice: 98.24,   change24h: -0.18, volume24h: 210_000_000,    category: 'bond'      },
  { id: 'spx',  symbol: 'SPX',  name: 'S&P 500 Token',        iconBg: ASSET_COLORS.SPX,  iconText: 'SP', price: 521.80,  fiatPrice: 521.80,  change24h: 0.54,  volume24h: 340_000_000,    category: 'equity'    },
  { id: 'oilt', symbol: 'OILT', name: 'Oil Futures Token',    iconBg: ASSET_COLORS.OILT, iconText: 'OL', price: 78.35,   fiatPrice: 78.35,   change24h: -1.24, volume24h: 95_000_000,     category: 'commodity' },
  { id: 'artf', symbol: 'ARTF', name: 'Art NFT Fund',         iconBg: ASSET_COLORS.ARTF, iconText: 'AR', price: 145.20,  fiatPrice: 145.20,  change24h: 3.67,  volume24h: 28_000_000,     category: 'equity'    },
  { id: 'crbn', symbol: 'CRBN', name: 'Carbon Credits Token', iconBg: ASSET_COLORS.CRBN, iconText: 'CC', price: 32.18,   fiatPrice: 32.18,   change24h: 7.44,  volume24h: 41_000_000,     category: 'commodity' },
] as const;

export const MOCK_ASSETS_MAP = Object.fromEntries(MOCK_ASSETS.map(a => [a.id, a]));

export type MockAsset = typeof MOCK_ASSETS[number];
