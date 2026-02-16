import Card from '@/components/shared/Card';
import { ArrowUpRight, Plus, ArrowDownLeft, Newspaper } from 'lucide-react';
import BottomNav from '@/components/layout/BottomNav';

export default function HomePage() {
  const news = [
    { title: "Amoy Testnet: Gold RWA Liquidity hits new highs", time: "5m ago" },
    { title: "New Asset: Tokenized Silver Sage (SLVR) Pending Registry", time: "1h ago" }
  ];

  return (
    <main className="p-6 pb-24 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-center">
        <h1 className="text-xl font-black italic tracking-tighter text-amber-500">LINAZ_GATE</h1>
        <div className="w-8 h-8 rounded-full bg-neutral-800 border border-white/10" />
      </header>

      <Card className="bg-gradient-to-br from-neutral-800 to-black py-8">
        <p className="text-neutral-500 text-xs mb-1 uppercase font-bold">Total Equity</p>
        <h2 className="text-3xl font-mono font-bold">$42,950.84</h2>
        <p className="text-emerald-500 text-xs font-bold mt-1">+$1,240.12 (2.4%)</p>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        <button className="flex flex-col items-center gap-2"><div className="p-4 rounded-2xl bg-neutral-900 border border-white/5"><ArrowUpRight size={20}/></div><span className="text-[10px] font-bold text-neutral-400">DEPOSIT</span></button>
        <button className="flex flex-col items-center gap-2"><div className="p-4 rounded-2xl bg-neutral-900 border border-white/5"><Plus size={20}/></div><span className="text-[10px] font-bold text-neutral-400">BUY</span></button>
        <button className="flex flex-col items-center gap-2"><div className="p-4 rounded-2xl bg-neutral-900 border border-white/5"><ArrowDownLeft size={20}/></div><span className="text-[10px] font-bold text-neutral-400">WITHDRAW</span></button>
      </div>

      <section className="space-y-4 pt-4 border-t border-white/5">
        <h3 className="text-neutral-400 font-bold flex items-center gap-2 text-xs uppercase tracking-widest">
          <Newspaper size={14} className="text-amber-500" /> Market Intelligence
        </h3>
        {news.map((item, i) => (
          <div key={i} className="flex justify-between items-start gap-4 py-2 border-b border-white/5">
            <p className="text-xs text-neutral-200 leading-tight font-medium">{item.title}</p>
            <span className="text-[10px] text-neutral-600 whitespace-nowrap font-mono">{item.time}</span>
          </div>
        ))}
      </section>
      <BottomNav />
    </main>
  );
}
