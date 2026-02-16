"use client"
import React, { useState } from 'react';
import { useSwapRWA } from '@/lib/hooks/useSwapRWA';
import { Loader2, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';

export default function TradePanel({ side = 'BUY', assetAddress = "0x5140fF89E5dB4083d09a067B93652E2789146B4E" }: { side?: 'BUY' | 'SELL', assetAddress?: string }) {
  const [amount, setAmount] = useState('');
  const { executeSwap, isSubmitting, isConfirming, isSuccess, hash, error } = useSwapRWA();

  const handleTrade = () => {
    if (!amount || isNaN(Number(amount))) return;
    executeSwap(assetAddress, amount, side);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="p-3 bg-neutral-900 rounded-lg border border-white/5">
          <label className="text-[9px] text-neutral-500 font-bold uppercase tracking-widest">Amount</label>
          <div className="flex justify-between items-center">
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="bg-transparent text-sm font-mono outline-none w-full text-white"
            />
            <span className="text-[10px] text-neutral-600 font-bold">{side === 'BUY' ? 'USDC' : 'RWA'}</span>
          </div>
        </div>

        <button
          onClick={handleTrade}
          disabled={isSubmitting || isConfirming}
          className={`w-full py-4 rounded-xl font-black text-xs tracking-widest flex items-center justify-center gap-2 transition-all ${
            side === 'BUY' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {(isSubmitting || isConfirming) && <Loader2 size={14} className="animate-spin" />}
          {isConfirming ? 'CONFIRMING...' : isSubmitting ? 'SIGNING...' : `${side}_RWA_ASSET`}
        </button>
      </div>

      {/* Status Notifications */}
      {isSuccess && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-3">
          <CheckCircle2 size={16} className="text-emerald-500" />
          <div className="flex-1">
            <p className="text-[10px] font-bold text-emerald-500 uppercase">Trade Successful</p>
            <a href={`https://amoy.polygonscan.com/tx/${hash}`} target="_blank" className="text-[9px] text-neutral-500 flex items-center gap-1 underline">View Receipt <ExternalLink size={8}/></a>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-center gap-3">
          <AlertCircle size={16} className="text-rose-500" />
          <p className="text-[9px] font-bold text-rose-500 uppercase">Execution Failed: Check Balance</p>
        </div>
      )}
    </div>
  );
}
