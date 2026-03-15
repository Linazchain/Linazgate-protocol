export interface Balance {
  asset:       string;   // asset ID
  symbol:      string;
  free:        number;   // available to trade
  locked:      number;   // in open orders
  total:       number;
  valueUsdt:   number;
  valueLocal:  number;   // in user's local currency
}

export interface Position {
  id:            string;
  assetId:       string;
  symbol:        string;
  quantity:      number;
  avgEntryPrice: number;
  currentPrice:  number;
  valueUsdt:     number;
  pnl:           number;
  pnlPct:        number;
  openedAt:      number;
}

export interface Portfolio {
  totalValueUsdt:  number;
  totalValueLocal: number;
  pnl24h:          number;
  pnl24hPct:       number;
  pnl7d:           number;
  pnl30d:          number;
  positions:       Position[];
  balances:        Balance[];
  updatedAt:       number;
}
