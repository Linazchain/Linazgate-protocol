export type AssetCategory = 'crypto' | 'estate' | 'commodity' | 'bond' | 'equity';
export type AssetStatus   = 'active' | 'suspended' | 'delisted';
export type AssetLiquidity = 'high' | 'medium' | 'low';
export interface AssetPrice {
  current: number; open24h: number; high24h: number; low24h: number;
  change24h: number; changePct24h: number; volume24h: number;
  marketCap: number; updatedAt: number;
}
export interface Asset {
  id: string; symbol: string; name: string;
  iconSymbol: string; iconColor: string;
  category: AssetCategory; status: AssetStatus; liquidity: AssetLiquidity;
  price: AssetPrice; description?: string;
}
