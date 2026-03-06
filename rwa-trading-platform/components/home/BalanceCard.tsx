'use client';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function BalanceCard() {
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  return (
    <div className="m-4 p-5 rounded-2xl bg-gradient-to-br from-midnight-700/60 to-sage-900/40 backdrop-blur-xl border border-sage-500/30 shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-normal text-midnight-400 tracking-wide">
          Est. Total Value(USDT)
        </span>
        <button
          onClick={() => setIsBalanceVisible(!isBalanceVisible)}
          className="w-8 h-8 rounded-md flex items-center justify-center bg-sage-500/10 text-sage-400 hover:bg-sage-500/20 active:scale-95 transition-all"
          aria-label={isBalanceVisible ? "Hide balance" : "Show balance"}
        >
          {isBalanceVisible ? <Eye size={16} /> : <EyeOff size={16} />}
        </button>
      </div>

      {/* Balance Display */}
      <div className="mb-1">
        <h1 className="text-4xl font-bold text-charcoal-50 tracking-tight">
          {isBalanceVisible ? '4.55' : '****'}
        </h1>
      </div>

      {/* Fiat Value */}
      <div className="mb-4">
        <p className="text-base font-normal text-midnight-400">
          {isBalanceVisible ? '≈₹417.69' : '≈₹****'}
        </p>
      </div>

      {/* PnL */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-midnight-400">TodayTodayToday's PNLapos;s PNLapos;s PNL</span>
        <span className="text-sm font-semibold text-red-400">
          {isBalanceVisible ? '-0.03797713 USDT' : '****'}
        </span>
        <span className="text-sm font-medium px-2 py-1 rounded-md bg-red-500/15 text-red-400">
          {isBalanceVisible ? '(-0.83%)' : '****'}
        </span>
        <ChevronDown size={16} className="text-midnight-400 ml-auto" />
      </div>

      {/* Add Funds Button */}
      <button className="w-auto mt-4 ml-auto px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 rounded-lg text-sm font-semibold text-charcoal-900 shadow-md shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center">
        Add Funds
      </button>
    </div>
  );
}
