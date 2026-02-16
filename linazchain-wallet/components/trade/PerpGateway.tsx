"use client"
import React from 'react';
import Card from '@/components/shared/Card';
import { Zap, ExternalLink, ShieldCheck } from 'lucide-react';

export default function PerpGateway() {
  const ROUTING_DESTINATION = "https://app.hyperliquid.xyz/join/LINAZGATE";

  return (
    <Card className="bg-amber-500/5 border-amber-500/20">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-500/20 rounded-lg"><Zap size={16} className="text-amber-500" /></div>
          <div>
            <h4 className="text-[11px] font-black uppercase">Perp_Aggregator</h4>
            <p className="text-[9px] text-neutral-500 uppercase font-bold tracking-tighter">Powered by Hyperliquid</p>
          </div>
        </div>
        <span className="text-[8px] px-2 py-0.5 bg-neutral-800 rounded border border-white/5 font-mono text-neutral-400">FEES: 0.01%</span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[10px] text-neutral-400">
          <ShieldCheck size={12} className="text-emerald-500" />
          <span>Optimized routing via MetaMask Gateway</span>
        </div>

        <button
          onClick={() => window.open(ROUTING_DESTINATION, '_blank')}
          className="w-full py-3 bg-neutral-900 border border-white/10 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
        >
          Launch Perp Terminal <ExternalLink size={12} />
        </button>
      </div>
    </Card>
  );
}
