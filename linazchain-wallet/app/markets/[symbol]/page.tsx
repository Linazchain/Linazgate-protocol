"use client"
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Share2, Star, ShieldCheck, Activity } from 'lucide-react';
import PriceChart from '@/components/markets/PriceChart';
import Card from '@/components/shared/Card';
import BottomNav from '@/components/layout/BottomNav';

export default function AssetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const symbol = params.symbol as string;

  return (
    <main className="min-h-screen bg-black text-white pb-24">
      <header className="flex justify-between items-center p-4 border-b border-white/5">
        <button onClick={() => router.back()}><ChevronLeft size={24} /></button>
        <div className="text-center">
          <h1 className="text-sm font-black font-mono">{symbol}/USDC</h1>
          <p className="text-[10px] text-emerald-500 font-bold">RWA_VERIFIED</p>
        </div>
        <div className="flex gap-4">
          <Star size={20} className="text-neutral-500" />
          <Share2 size={20} className="text-neutral-500" />
        </div>
      </header>

      <div className="p-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-mono font-bold">1,204.00</h2>
          <p className="text-emerald-500 text-xs font-bold">+$12.40 (+0.12%)</p>
        </div>
        <div className="text-right text-[10px] text-neutral-500 font-mono">
          <p>24h High: 1,215.00</p>
          <p>24h Low: 1,190.40</p>
        </div>
      </div>

      <PriceChart symbol={symbol === 'LPRE' ? 'BTC' : symbol} />

      <div className="p-4 space-y-6">
        <section className="grid grid-cols-2 gap-4">
          <Card className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500 font-bold uppercase">Market Cap</span>
            <span className="text-sm font-mono">$12.4M</span>
          </Card>
          <Card className="flex flex-col gap-1">
            <span className="text-[10px] text-neutral-500 font-bold uppercase">Total Supply</span>
            <span className="text-sm font-mono">10,000 {symbol}</span>
          </Card>
        </section>

        <section className="space-y-3">
          <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Asset Intelligence</h3>
          <div className="space-y-2">
            {[
              { label: "Contract", val: "0x5140...6B4E", icon: ShieldCheck },
              { label: "Liquidity", val: "$2.4M Locked", icon: Activity }
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center p-3 bg-neutral-900/50 rounded-xl border border-white/5">
                <div className="flex items-center gap-2">
                  <item.icon size={14} className="text-amber-500" />
                  <span className="text-[10px] font-bold text-neutral-400">{item.label}</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-200">{item.val}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-20 left-0 right-0 p-4 bg-black/80 backdrop-blur-md flex gap-4">
        <button className="flex-1 py-4 bg-emerald-600 rounded-xl font-black text-xs uppercase" onClick={() => router.push('/trade')}>Buy {symbol}</button>
        <button className="flex-1 py-4 bg-rose-600 rounded-xl font-black text-xs uppercase" onClick={() => router.push('/trade')}>Sell {symbol}</button>
      </div>
      <BottomNav />
    </main>
  );
}
