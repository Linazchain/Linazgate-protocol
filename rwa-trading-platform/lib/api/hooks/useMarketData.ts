'use client';
import { useEffect, useRef } from 'react';
import { useMarketStore } from '@/store';

export function useMarketData(symbols?: string[]) {
  const { assets } = useMarketStore();
  const fetched = useRef(false);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    const syms = symbols ?? assets.map((a: any) => a.symbol);
    if (!syms.length) return;

    fetch(`/api/market/prices?symbols=${syms.join(',')}`)
      .then(r => r.json())
      .then(({ data, source }) => {
        if (!data?.length) return;
        // Merge live prices into store — keep all assets, update prices
        const current = useMarketStore.getState().assets;
        const liveMap = Object.fromEntries(data.map((d: any) => [d.symbol, d]));
        const updated = current.map((a: any) => {
          const live = liveMap[a.symbol];
          return live ? { ...a, price: live.price } : a;
        });
        useMarketStore.setState({ assets: updated, isLoading: false });
        if (source !== 'mock') console.log(`[useMarketData] Live prices loaded (${data.length} assets)`);
      })
      .catch(err => console.warn('[useMarketData] Using mock data:', err.message));
  }, []);
}
