export type RwaCategory = 'real_estate' | 'commodity' | 'bond' | 'equity' | 'crypto' | 'other';
export type NewsSource = 'CoinDesk' | 'The Block' | 'Decrypt' | 'Bloomberg' | 'Reuters';

export interface NewsPost {
  id: string;
  source: NewsSource | string;
  headline: string;
  summary: string;                 // required
  category: RwaCategory;
  url: string;
  timestamp: number;
  isBreaking: boolean;
}

export interface FeaturedListing {
  id: string;
  assetSymbol: string;
  assetColor: string;
  name: string;                    // used by component
  tagline: string;                 // used by component
  yieldApr?: number;               // used by component
  totalValue?: number;             // used by component
  backedBy?: string;               // used by component
  minInvest?: number;              // used by component
  isNew?: boolean;
  isTrending?: boolean;
  
  // Legacy/compatibility fields (some mock data still uses these)
  title?: string;
  subtitle?: string;
  apr?: number;
  tvl?: number;
  custodian?: string;
  tag?: string;
  tagColor?: string;
}

export interface YieldOpportunity {
  id: string;
  assetSymbol: string;
  assetColor: string;
  title: string;
  lockPeriod: string;
  timeLeft?: string;
  apr: number;
  stakedAmt: number;
  minInvest: number;
  isFlexible: boolean;
}

export interface CategoryCard {
  id: RwaCategory;
  label: string;
  description: string;
  assetCount: number;
  totalTvl: number;
  color: string;
  change7d: number;
}

export interface TrendingAsset {
  assetId: string;
  symbol: string;
  iconSymbol: string;              // required by component
  iconColor?: string;
  price: number;
  changePct: number;               // required by component (24h change)
  changePct7d?: number;            // optional 7d change
  reason?: string;
  name?: string;                   // optional display name
  change7d?: number;               // legacy alias for changePct7d
  volume7d?: number;               // optional volume
}