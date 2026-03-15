/**
 * Binance adapter — tickers, order book, recent trades.
 * Public endpoints only — no auth needed for market data.
 * Server-side only.
 */
import { apiFetch } from './fetch';
import { API_CONFIG } from './config';
import type { OrderBook, OrderBookEntry, Trade } from '@/types/trade';

const cfg  = API_CONFIG.binance;
const BASE = cfg.baseUrl;

export async function getTicker(pair: string) {
  return apiFetch<Record<string, string>>(
    `${BASE}/ticker/24hr?symbol=${pair}`,
    { source: 'Binance', timeout: cfg.timeout },
  );
}

export async function getOrderBook(pair: string, limit: 10|20|50|100 = 20): Promise<OrderBook> {
  const raw = await apiFetch<{ bids: [string,string][]; asks: [string,string][] }>(
    `${BASE}/depth?symbol=${pair}&limit=${limit}`,
    { source: 'Binance', timeout: cfg.timeout },
  );
  const mapSide = (entries: [string,string][]): OrderBookEntry[] => {
    let cum = 0;
    return entries.map(([p, q]) => {
      const price = parseFloat(p), qty = parseFloat(q);
      cum += price * qty;
      return { price, quantity: qty, total: cum };
    });
  };
  const bids = mapSide(raw.bids);
  const asks = mapSide(raw.asks);
  return {
    assetId: pair, bids, asks,
    spread:  bids.length && asks.length ? asks[0].price - bids[0].price : 0,
    mid:     bids.length && asks.length ? (bids[0].price + asks[0].price) / 2 : 0,
  };
}

export async function getRecentTrades(pair: string, limit = 20): Promise<Trade[]> {
  const raw = await apiFetch<{ id:number; price:string; qty:string; quoteQty:string; time:number; isBuyerMaker:boolean }[]>(
    `${BASE}/trades?symbol=${pair}&limit=${limit}`,
    { source: 'Binance', timeout: cfg.timeout },
  );
  return raw.map(t => ({
    id: String(t.id), assetId: pair,
    symbol:   pair.replace('USDT', ''),
    side:     t.isBuyerMaker ? 'sell' : 'buy',
    price:    parseFloat(t.price),
    quantity: parseFloat(t.qty),
    total:    parseFloat(t.quoteQty),
    timestamp: t.time,
  }));
}
