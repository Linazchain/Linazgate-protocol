/**
 * Trade types — orders, fills, order book.
 * Principle 1: Every type answers "does this help an investor trade RWAs?"
 */

export type OrderSide   = 'buy'  | 'sell';
export type OrderType   = 'market' | 'limit' | 'stop';
export type OrderStatus = 'open' | 'filled' | 'cancelled' | 'partial';

export interface Order {
  id:          string;
  assetId:     string;
  symbol:      string;
  side:        OrderSide;
  type:        OrderType;
  status:      OrderStatus;
  price:       number;       // limit/stop price; 0 for market
  quantity:    number;       // asset units
  filled:      number;       // units filled so far
  total:       number;       // price * quantity in USDT
  createdAt:   number;       // unix ms
  updatedAt:   number;
}

export interface Trade {
  id:        string;
  assetId:   string;
  symbol:    string;
  side:      OrderSide;
  price:     number;
  quantity:  number;
  total:     number;
  timestamp: number;
}

export interface OrderBookEntry {
  price:    number;
  quantity: number;
  total:    number;
}

export interface OrderBook {
  assetId:  string;
  bids:     OrderBookEntry[];
  asks:     OrderBookEntry[];
  spread:   number;
  mid:      number;
}
