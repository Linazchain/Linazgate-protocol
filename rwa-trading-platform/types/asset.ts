/**
 * Asset types — the core data model of Linaz.
 * Principle 1: Every type answers "does this help an investor access RWAs?"
 */

export type AssetCategory =
  | 'crypto'
  | 'estate'      // Real estate
  | 'commodity'   // Gold, silver, oil
  | 'bond'        // Government, corporate bonds
  | 'equity';     // Tokenized stocks

export type AssetStatus = 'active' | 'paused' | 'delisted';

export interface PriceData {
  current:    number;
  open24h:    number;
  high24h:    number;
  low24h:     number;
  change24h:  number;     // absolute change
  changePct24h: number;   // percentage change
  volume24h:  number;
  marketCap?: number;
  updatedAt:  number;     // unix timestamp ms
}

export interface Asset {
  id:           string;
  symbol:       string;   // e.g. "BTC", "XAUUSD", "LINAZ-RE-DXB-01"
  name:         string;   // e.g. "Bitcoin", "Gold", "Dubai Marina Apt #12"
  category:     AssetCategory;
  status:       AssetStatus;
  price:        PriceData;
  iconSymbol:   string;   // 2-3 char for generated icon, e.g. "BT", "AU"
  iconColor:    string;   // hex — from category palette
  description?: string;
  // RWA-specific
  issuer?:      string;
  underlying?:  string;   // the real-world asset backing the token
  geography?:   string;   // ISO country code or region
  yieldApr?:    number;   // annual yield percentage if applicable
  minInvestment?: number;
  liquidity:    'high' | 'medium' | 'low';
}

export interface AssetDetail extends Asset {
  about:        string;
  stats: {
    allTimeHigh:   number;
    allTimeLow:    number;
    circulatingSupply?: number;
    totalSupply?:  number;
  };
  tags:         string[];
}
