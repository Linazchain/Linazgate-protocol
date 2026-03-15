'use client';
/**
 * Fetches live prices on mount, updates marketStore.
 * Zero UI logic — pure data layer.
 */
import { useEffect, useRef } from 'react';
import { useMarketStore } from '@/store';

export function useMarketData(symbols?: string[]) {
  const { assets } = useMarketStore();
  const fetched = useRef(false);
  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;
    const syms = symbols ?? assets.map((a: { symbol: string }) => a.symbol);
    if (!syms.length) return;
    fetch(`/api/market/prices?symbols=${syms.join(',')}`)
      .then(r => r.json())
      .then(({ data }) => {
        if (!data?.length) return;
        const current = useMarketStore.getState().assets;
        const updated = current.map((a: { symbol: string }) => data.find((d: { symbol: string }) => d.symbol === a.symbol) ?? a);
        useMarketStore.setState({ assets: updated });
      })
      .catch(() => {/* silently use existing store data */});
  }, []);
}
