/**
 * CoinGecko adapter — prices, market data, OHLC.
 * Server-side only. Called from Next.js API routes.
 * Never import in client components.
 */
import { apiFetch } from './fetch';
import { API_CONFIG } from './config';
import type { Asset } from '@/types/asset';

const cfg     = API_CONFIG.coingecko;
const BASE    = cfg.key ? cfg.proUrl : cfg.baseUrl;
const HEADERS: Record<string, string> = cfg.key ? { 'x-cg-pro-api-key': cfg.key } : {};

interface CoinGeckoMarket {
  id: string; symbol: string; name: string;
  current_price: number; price_change_24h: number;
  price_change_percentage_24h: number;
  high_24h: number; low_24h: number;
  total_volume: number; market_cap: number;
  last_updated: string;
}

export async function getMarketPrices(coinIds: string[]): Promise<CoinGeckoMarket[]> {
  if (!coinIds.length) return [];
  return apiFetch<CoinGeckoMarket[]>(
    `${BASE}/coins/markets?vs_currency=usd&ids=${coinIds.join(',')}&order=market_cap_desc&sparkline=false`,
    { headers: HEADERS, source: 'CoinGecko', timeout: cfg.timeout },
  );
}

export async function getOhlcData(coinId: string, days: 1|7|30|90 = 7) {
  return apiFetch<[number,number,number,number,number][]>(
    `${BASE}/coins/${coinId}/ohlc?vs_currency=usd&days=${days}`,
    { headers: HEADERS, source: 'CoinGecko', timeout: cfg.timeout },
  );
}

export function mapToAsset(cg: CoinGeckoMarket, existing: Asset): Asset {
  return {
    ...existing,
    price: {
      current:      cg.current_price,
      open24h:      cg.current_price - cg.price_change_24h,
      high24h:      cg.high_24h,
      low24h:       cg.low_24h,
      change24h:    cg.price_change_24h,
      changePct24h: cg.price_change_percentage_24h,
      volume24h:    cg.total_volume,
      marketCap:    cg.market_cap,
      updatedAt:    new Date(cg.last_updated).getTime(),
    },
  };
}
