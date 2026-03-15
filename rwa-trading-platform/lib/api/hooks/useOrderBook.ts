'use client';
import { useState, useEffect } from 'react';
import type { OrderBook } from '@/types/trade';

export function useOrderBook(symbol: string | null) {
  const [orderBook, setOrderBook] = useState<OrderBook | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (!symbol) return;
    setIsLoading(true);
    fetch(`/api/market/orderbook?symbol=${symbol}`)
      .then(r => r.json())
      .then(({ data }) => { if (data) setOrderBook(data); })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [symbol]);
  return { orderBook, isLoading };
}
