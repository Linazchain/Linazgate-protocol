'use client';
import React from 'react';

interface Trade { price: number; size: number; time: string; side: 'buy' | 'sell'; }

function genTrades(base: number, count: number): Trade[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const side = Math.random() > 0.5 ? 'buy' : 'sell';
    const price = base + (Math.random() - 0.5) * base * 0.002;
    const size = +(Math.random() * 1.5 + 0.01).toFixed(4);
    const d = new Date(now - i * 8000);
    return { price: +price.toFixed(2), size, time: `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`, side };
  });
}

interface RecentTradesProps { basePrice: number; }

export const RecentTrades: React.FC<RecentTradesProps> = ({ basePrice }) => {
  const trades = genTrades(basePrice, 20);
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-midnight-700">
        <span className="text-xs font-semibold text-charcoal-300">Recent Trades</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1 text-[10px] text-charcoal-600 uppercase tracking-wider">
        <span>Price</span><span>Size</span><span>Time</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {trades.map((t, i) => (
          <div key={i} className="flex items-center justify-between px-3 py-0.5 text-xs font-mono">
            <span className={t.side === 'buy' ? 'text-emerald-400' : 'text-red-400'}>{t.price.toLocaleString()}</span>
            <span className="text-charcoal-400">{t.size}</span>
            <span className="text-charcoal-600">{t.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default RecentTrades;
