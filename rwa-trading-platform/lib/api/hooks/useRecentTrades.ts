'use client';
import { useState, useEffect } from 'react';
import type { Trade } from '@/types/trade';

export function useRecentTrades(symbol: string | null, limit = 20) {
  const [trades,    setTrades]    = useState<Trade[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (!symbol) return;
    setIsLoading(true);
    fetch(`/api/market/trades?symbol=${symbol}&limit=${limit}`)
      .then(r => r.json())
      .then(({ data }) => { if (data?.length) setTrades(data); })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [symbol]);
  return { trades, isLoading };
}
