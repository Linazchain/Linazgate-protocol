/**
 * Discover types — news, featured listings, yield, categories.
 *
 * Principle 1: Every type answers "does this help an investor access RWAs?"
 * Principle 8: Types live here. API adapters in lib/api/.
 *   When Binance/CoinGecko/news APIs are connected in Phase 8,
 *   they map their responses to these types — components never change.
 */

export type RwaCategory = 'real_estate' | 'commodity' | 'bond' | 'equity' | 'crypto' | 'other';

export type NewsSource =
  | 'CoinDesk'
  | 'The Block'
  | 'Decrypt'
  | 'Bloomberg'
  | 'Reuters'
  | 'RWA.xyz'
  | 'Linaz';

export interface NewsPost {
  id:        string;
  source:    NewsSource;
  headline:  string;
  summary?:  string;
  category:  RwaCategory;
  url:       string;
  timestamp: number;
  isBreaking?: boolean;
}

export interface FeaturedListing {
  id:          string;
  assetId:     string;
  symbol:      string;
  name:        string;
  iconSymbol:  string;
  iconColor:   string;
  category:    RwaCategory;
  tagline:     string;          // e.g. "Prime Dubai real estate, tokenized"
  yieldApr?:   number;
  minInvest:   number;          // min investment in USDT
  totalValue:  number;          // total asset value
  backedBy:    string;          // e.g. "Physical gold in Zurich vault"
  isNew:       boolean;
  isTrending:  boolean;
}

export interface YieldOpportunity {
  id:         string;
  assetId:    string;
  symbol:     string;
  name:       string;
  iconSymbol: string;
  iconColor:  string;
  apr:        number;
  apyBonus?:  number;           // bonus APY for limited time
  lockupDays: number;           // 0 = flexible
  minUsdt:    number;
  totalStaked: number;          // total USDT staked
  endsAt?:    number;           // unix ms, undefined = ongoing
}

export interface CategoryCard {
  id:         RwaCategory;
  label:      string;
  description: string;
  assetCount: number;
  totalTvl:   number;           // total value locked in USDT
  color:      string;
  change7d:   number;           // 7-day % change
}

export interface TrendingAsset {
  assetId:     string;
  symbol:      string;
  name:        string;
  iconSymbol:  string;
  iconColor:   string;
  price:       number;
  changePct7d: number;
  reason:      string;          // e.g. "Volume up 240% this week"
}
