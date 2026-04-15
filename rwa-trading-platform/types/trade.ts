export type MarketMode  = 'spot' | 'futures' | 'swap';
export type OrderSide   = 'buy' | 'sell';
export type OrderType   = 'market' | 'limit' | 'stop';
export type OrderStatus = 'open' | 'filled' | 'cancelled' | 'partial';
export interface Order {
  id: string; assetId: string; symbol: string;
  side: OrderSide; type: OrderType; status: OrderStatus;
  price: number; quantity: number; filled: number; total: number;
  timestamp: number; createdAt: number; updatedAt: number;
}
export interface Trade {
  id: string; assetId: string; symbol: string; side: OrderSide;
  price: number; quantity: number; total: number; timestamp: number;
}
export interface OrderBookEntry { price: number; quantity: number; total: number; }
export interface OrderBook {
  assetId: string; bids: OrderBookEntry[]; asks: OrderBookEntry[];
  spread: number; mid: number;
}
