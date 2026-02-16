"use client"
import React, { useState } from 'react';
import { Eye, EyeOff, TrendingUp } from 'lucide-react';
import Card from '@/components/shared/Card';

export default function BalanceCard({ totalValue = 0 }: { totalValue?: number }) {
  const [show, setShow] = useState(true);

  return (
    <Card className="bg-gradient-to-br from-neutral-900 to-black border-amber-500/10">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Total Portfolio Value</span>
          <button onClick={() => setShow(!show)} className="text-neutral-600">
            {show ? <Eye size={14} /> : <EyeOff size={14} />}
          </button>
        </div>
        <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold">
          <TrendingUp size={12} />
          <span>+$124.50 Today</span>
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <h2 className="text-3xl font-mono font-black">
          {show ? `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}` : '••••••••'}
        </h2>
        <span className="text-xs text-neutral-500 font-bold">USD</span>
      </div>

      <div className="mt-6 h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden flex">
        <div className="h-full bg-blue-500" style={{ width: '60%' }} />
        <div className="h-full bg-amber-500" style={{ width: '25%' }} />
        <div className="h-full bg-yellow-600" style={{ width: '15%' }} />
      </div>
    </Card>
  );
}
