import type { NewsPost, FeaturedListing, YieldOpportunity, CategoryCard, TrendingAsset } from '@/types/discover';

const B = 1736942400000;
const D = 86400000;

export const MOCK_NEWS: NewsPost[] = [
  { id: 'n-001', source: 'CoinDesk', category: 'real_estate', headline: 'Dubai tokenized real estate market hits $2.5B TVL milestone', summary: '', timestamp: B - D * 1, url: '#', isBreaking: true },
  { id: 'n-002', source: 'Bloomberg', category: 'commodity', headline: 'Gold-backed token trading volume surges 180% as inflation fears mount', summary: '', timestamp: B - D * 2, url: '#', isBreaking: false },
  { id: 'n-003', source: 'Bloomberg', category: 'bond', headline: 'BlackRock expands tokenized Treasury fund to $10B AUM', summary: '', timestamp: B - D * 3, url: '#', isBreaking: false },
  { id: 'n-004', source: 'CoinDesk', category: 'equity', headline: 'First tokenized Apple shares go live on Polygon network', summary: '', timestamp: B - D * 4, url: '#', isBreaking: false },
  { id: 'n-005', source: 'Reuters', category: 'real_estate', headline: 'Singapore approves first regulated RWA real estate platform', summary: '', timestamp: B - D * 5, url: '#', isBreaking: false },
  { id: 'n-006', source: 'CoinDesk', category: 'crypto', headline: 'Ethereum ETF inflows hit record $500M in single day', summary: '', timestamp: B - D * 6, url: '#', isBreaking: false },
];

export const MOCK_FEATURED: FeaturedListing[] = [
  { id: 'dubai-marina-tower', assetSymbol: 'DX', assetColor: '#34d399', name: 'Dubai Marina Tower', tagline: 'Prime Dubai real estate, fully tokenized', title: 'Dubai Marina Tower', subtitle: 'Prime Dubai real estate, fully tokenized', apr: 8.4, tvl: 24500000, minInvest: 100, custodian: 'Dubai Land Dept', tag: 'Hot', tagColor: 'var(--profit)' },
  { id: 'physical-gold-xau', assetSymbol: 'XAU', assetColor: '#fbbf24', name: 'Physical Gold', tagline: '1:1 backed by allocated gold in Zurich', title: 'Physical Gold', subtitle: '1:1 backed by allocated gold in Zurich', apr: 0, tvl: 180000000, minInvest: 10, custodian: 'Zurich Free Ports', tag: 'Verified', tagColor: 'var(--warning)' },
  { id: 'us-tbill-token', assetSymbol: 'TB', assetColor: '#a78bfa', name: 'US T-Bill Token', tagline: 'Short-term US government debt, tokenized', title: 'US T-Bill Token', subtitle: 'Short-term US government debt, tokenized', apr: 5.2, tvl: 92000000, minInvest: 50, custodian: 'BNY Mellon', tag: 'New', tagColor: '#a78bfa' },
];

export const MOCK_YIELD: YieldOpportunity[] = [
  { id: 'eth-flex', assetSymbol: 'ETH', assetColor: '#627eea', title: 'ETH Flexible', lockPeriod: 'Flexible', apr: 4.8, stakedAmt: 48000000, minInvest: 10, isFlexible: true },
  { id: 'tbill-30d', assetSymbol: 'TB', assetColor: '#a78bfa', title: 'T-Bill 30D', lockPeriod: '30D', apr: 5.1, stakedAmt: 12000000, minInvest: 50, isFlexible: false, timeLeft: '19d left' },
  { id: 'dubai-yield', assetSymbol: 'DX', assetColor: '#34d399', title: 'Dubai RE Yield', lockPeriod: '90D', apr: 8.4, stakedAmt: 6500000, minInvest: 100, isFlexible: false },
  { id: 'btc-flex', assetSymbol: 'BTC', assetColor: '#f7931a', title: 'BTC Flexible', lockPeriod: 'Flexible', apr: 2.1, stakedAmt: 95000000, minInvest: 20, isFlexible: true },
];

export const MOCK_CATEGORIES: CategoryCard[] = [
  { id: 'real_estate', label: 'Real Estate', description: 'Tokenized property worldwide', assetCount: 12, totalTvl: 840000000, color: '#34d399', change7d: 3.2 },
  { id: 'commodity', label: 'Commodity', description: 'Gold, silver, oil and more', assetCount: 8, totalTvl: 620000000, color: '#f59e0b', change7d: 1.8 },
  { id: 'bond', label: 'Bonds', description: 'Government & corporate debt', assetCount: 6, totalTvl: 480000000, color: '#a78bfa', change7d: -0.4 },
  { id: 'equity', label: 'Equity', description: 'Tokenized stocks & ETFs', assetCount: 15, totalTvl: 320000000, color: '#60a5fa', change7d: 2.1 },
  { id: 'crypto', label: 'Crypto', description: 'Digital native assets', assetCount: 24, totalTvl: 1200000000, color: '#f7931a', change7d: 4.6 },
];

export const MOCK_TRENDING: TrendingAsset[] = [
  { assetId: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', iconSymbol: 'BTC', changePct: 8.4, price: 67842.50, change7d: 8.4, volume7d: 198000000000 },
  { assetId: 'gold', symbol: 'XAU', name: 'Gold', iconSymbol: 'XAU', changePct: 3.2, price: 2318.40, change7d: 3.2, volume7d: 6200000000 },
  { assetId: 'dubai-re', symbol: 'DXB1', name: 'Dubai Real Estate', iconSymbol: 'DXB1', changePct: 2.8, price: 1420, change7d: 2.8, volume7d: 17500000 },
  { assetId: 'ethereum', symbol: 'ETH', name: 'Ethereum', iconSymbol: 'ETH', changePct: -2.1, price: 3541.20, change7d: -2.1, volume7d: 99000000000 },
  { assetId: 'tbill', symbol: 'TBILL', name: 'US Treasury Bill', iconSymbol: 'TBILL', changePct: 0.1, price: 98.75, change7d: 0.1, volume7d: 644000000 },
];