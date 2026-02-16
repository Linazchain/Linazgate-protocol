"use client"
import Link from 'next/link';
import BottomNav from '@/components/layout/BottomNav';
import { Search } from 'lucide-react';

export default function MarketsPage() {
  const assets = [
    { name: "Manhattan RE", symbol: "LPRE", price: "1,204.00", change: "+0.12%" },
    { name: "Gold Standard", symbol: "PAXG", price: "2,042.10", change: "-0.04%" },
    { name: "US Treasury", symbol: "USTB", price: "98.20", change: "+0.01%" }
  ];

  return (
    <main className="p-4 pb-24 max-w-md mx-auto space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600" size={16} />
        <input placeholder="Search RWA Markets" className="w-full bg-neutral-900 border border-white/5 rounded-full py-3 pl-12 text-sm outline-none focus:border-amber-500/50" />
      </div>

      <div className="flex gap-6 border-b border-white/5 pb-2 overflow-x-auto no-scrollbar">
        {["All", "Real Estate", "Commodities", "Bonds"].map((cat, i) => (
          <span key={cat} className={`text-xs font-bold whitespace-nowrap ${i === 0 ? "text-amber-500" : "text-neutral-500"}`}>{cat}</span>
        ))}
      </div>

      <div className="space-y-4">
        {assets.map((asset) => (
          <Link key={asset.symbol} href={`/markets/${asset.symbol}`} className="flex justify-between items-center p-2 hover:bg-neutral-900/50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-900 rounded-full border border-white/5 flex items-center justify-center font-bold text-neutral-400">{asset.symbol[0]}</div>
              <div>
                <p className="text-sm font-bold">{asset.name}</p>
                <p className="text-[10px] text-neutral-500 font-mono">{asset.symbol}/USDC</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-mono font-bold">${asset.price}</p>
              <p className={`text-[10px] font-bold ${asset.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>{asset.change}</p>
            </div>
          </Link>
        ))}
      </div>
      <BottomNav />
    </main>
  );
}
