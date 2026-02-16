"use client"
import React, { useState, useEffect } from 'react';
import TradePanel from '@/components/trade/TradePanel';
import PriceChart from '@/components/markets/PriceChart';

export default function TradePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen bg-black" />;

  return (
    <div className="flex flex-col h-screen bg-black text-white pb-20">
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        <div className="flex-1 border-b md:border-b-0 md:border-r border-zinc-800">
          <PriceChart symbol="POLUSDT" />
        </div>
        <div className="w-full md:w-80 p-4">
          <TradePanel />
        </div>
      </div>
    </div>
  );
}
