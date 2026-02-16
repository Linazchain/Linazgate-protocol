"use client"
import React, { useState, useEffect } from 'react';
import BalanceCard from '@/components/wallet/BalanceCard';
import ActionButtons from '@/components/wallet/ActionButtons';

export default function WalletPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="min-h-screen bg-black" />;

  return (
    <div className="p-4 bg-black min-h-screen pb-24 text-white">
      <h1 className="text-2xl font-bold mb-6">Total Assets</h1>
      <BalanceCard />
      <div className="mt-8">
        <ActionButtons />
      </div>
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Asset List</h2>
        <div className="space-y-4">
          {['POL', 'USDT', 'BTC', 'GOLD'].map((asset) => (
            <div key={asset} className="p-4 bg-zinc-900 rounded-xl flex justify-between items-center">
              <span>{asset}</span>
              <span className="font-mono">0.00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
