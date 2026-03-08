'use client';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function BalanceCard() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="m-4 p-5 rounded-2xl bg-gradient-to-br from-midnight-700/60 to-sage-900/40 backdrop-blur-xl border border-sage-500/30 shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-midnight-400">Est. Total Value (USDT)</span>
        <button onClick={() => setVisible(!visible)} className="w-8 h-8 rounded-md bg-sage-500/10 text-sage-400 flex items-center justify-center">
          {visible ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
      </div>
      <h1 className="text-4xl font-bold text-charcoal-50 mb-1">{visible ? '4.55' : '****'}</h1>
      <p className="text-base text-midnight-400 mb-4">{visible ? '≈$4.55' : '≈$****'}</p>
      <div className="flex items-center gap-2">
        <span className="text-sm text-midnight-400">Today's PNL</span>
        <span className="text-sm font-semibold text-red-400">{visible ? '-0.038 USDT' : '****'}</span>
        <span className="px-2 py-1 rounded-md bg-red-500/15 text-red-400 text-sm font-medium">{visible ? '(-0.83%)' : '****'}</span>
        <ChevronDown size={16} className="text-midnight-400 ml-auto" />
      </div>
      <button className="mt-4 px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg text-sm font-semibold text-charcoal-900 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-all">Add Funds</button>
    </div>
  );
}
