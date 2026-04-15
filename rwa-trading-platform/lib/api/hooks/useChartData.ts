'use client';
import { useState, useEffect, useRef } from 'react';
import type { PricePoint, Timeframe } from '@/lib/mock-data/charts';

const TF_DAYS: Record<Timeframe, number> = { '1H':1, '1D':1, '1W':7, '1M':30 };

export function useChartData(symbol: string | null, timeframe: Timeframe) {
  const [data,      setData]      = useState<PricePoint[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [source,    setSource]    = useState<'live'|'mock'>('mock');
  const lastFetch = useRef('');

  useEffect(() => {
    if (!symbol) return;
    const key = `${symbol}-${timeframe}`;
    if (lastFetch.current === key) return;
    lastFetch.current = key;

    setIsLoading(true);
    fetch(`/api/market/chart?symbol=${symbol}&days=${TF_DAYS[timeframe]}`)
      .then(r => r.json())
      .then(({ data: pts, source: src }) => {
        if (pts?.length) {
          setData(pts);
          setSource(src === 'coingecko' ? 'live' : 'mock');
        }
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [symbol, timeframe]);

  return { data, isLoading, source };
}
