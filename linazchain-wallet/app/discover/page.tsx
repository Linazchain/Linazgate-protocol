import BottomNav from '@/components/layout/BottomNav';
import Card from '@/components/shared/Card';
import { Flame, Rocket, Shield } from 'lucide-react';

export default function DiscoverPage() {
  const categories = [
    { name: "Trending", icon: Flame },
    { name: "New RWAs", icon: Rocket },
    { name: "Audit Reports", icon: Shield }
  ];

  return (
    <main className="p-4 pb-24 max-w-md mx-auto space-y-6">
      <h1 className="text-xl font-black tracking-tighter uppercase">Intelligence_Feed</h1>

      <div className="flex gap-4 overflow-x-auto no-scrollbar">
        {categories.map(cat => (
          <button key={cat.name} className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-white/5 rounded-full whitespace-nowrap">
            <cat.icon size={14} className="text-amber-500" />
            <span className="text-[10px] font-black uppercase">{cat.name}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {[
          { title: "Real Estate Tokenization vs Bonds: A 2026 Outlook", source: "LinazGate Research", time: "2h ago" },
          { title: "Manhattan RE Pool Liquidity Audit: Verified by Chainlink", source: "Security Labs", time: "5h ago" },
          { title: "Commodity Index rebalances for Q1 protocol fees", source: "DAO Governance", time: "1d ago" }
        ].map((news, i) => (
          <Card key={i} className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-amber-500">
              <span className="uppercase tracking-widest">{news.source}</span>
              <span className="text-neutral-600 font-mono">{news.time}</span>
            </div>
            <p className="text-sm font-bold leading-tight">{news.title}</p>
            <div className="pt-2 flex gap-4">
              <span className="text-[9px] text-neutral-500 uppercase font-bold">#RealEstate</span>
              <span className="text-[9px] text-neutral-500 uppercase font-bold">#Audit</span>
            </div>
          </Card>
        ))}
      </div>
      <BottomNav />
    </main>
  );
}
