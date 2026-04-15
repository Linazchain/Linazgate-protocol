export type RwaCategory = 'real_estate'|'commodity'|'bond'|'equity'|'crypto'|'other';
export type NewsSource  = 'CoinDesk'|'The Block'|'Decrypt'|'Bloomberg'|'Reuters';
export interface NewsPost {
  id: string; source: NewsSource|string; headline: string; summary: string;
  category: RwaCategory; url: string; timestamp: number; isBreaking: boolean;
}
export interface FeaturedListing {
  id: string;
  assetSymbol: string;
  assetColor: string;
  name: string;               // was title
  tagline: string;            // was subtitle
  yieldApr?: number;          // was apr
  totalValue?: number;        // was tvl
  backedBy?: string;          // was custodian
  minInvest?: number;
  isNew?: boolean;
  isTrending?: boolean;
  // Keep any other fields used elsewhere (e.g., tag, tagColor may still be used)
  tag?: string;
  tagColor?: string;
}
export interface YieldOpportunity {
  id: string; assetSymbol: string; assetColor: string;
  title: string; lockPeriod: string; timeLeft?: string;
  apr: number; stakedAmt: number; minInvest: number; isFlexible: boolean;
}
export interface CategoryCard {
  id: RwaCategory; label: string; description: string;
  assetCount: number; totalTvl: number; color: string; change7d: number;
}
export interface TrendingAsset {
  assetId: string;        // unique identifier
  symbol: string;         // e.g., "BTC"
  iconSymbol: string;     // e.g., "BTC" or asset ticker for icon
  iconColor?: string;     // optional if there's a default
  price: number;          // current price
  changePct: number;      // 24h change percentage (e.g., +3.2 or -1.5)
  changePct7d?: number;
  reason?: string;        // e.g., "🔥 High volume"
}
