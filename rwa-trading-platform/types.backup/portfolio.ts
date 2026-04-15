export interface PortfolioBalance {
  asset: string; free: number; locked: number; total: number; usd: number;
}
export interface PortfolioPosition {
  assetId: string; symbol: string; name: string;
  quantity: number; avgCost: number; currentPrice: number;
  value: number; pnl: number; pnlPct: number; allocation: number; color: string;
}
export interface Portfolio {
  totalValueUsdt: number;
  totalValueLocal?: number;   // <-- add this line
  pnl24h: number;
  pnl24hPct: number;
  pnl7d: number;
  pnl30d: number;
  balances: PortfolioBalance[];
  positions: PortfolioPosition[];
}