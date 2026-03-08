'use client';
import tokens from '@/design-system/tailwind-tokens';
import React, { useState } from 'react';
import { Eye, EyeOff, ArrowDownLeft, ArrowUpRight, RefreshCw, History } from 'lucide-react';
import { Button } from '@/components/shared/Button';

interface WalletOverviewProps {
  spotBalance: number;
  fundingBalance: number;
  pnl24h: number;
  onDeposit: () => void;
  onWithdraw: () => void;
  onTransfer: () => void;
  onHistory: () => void;
}

const fmt = (n: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export const WalletOverview: React.FC<WalletOverviewProps> = ({
  spotBalance, fundingBalance, pnl24h, onDeposit, onWithdraw, onTransfer, onHistory,
}) => {
  const [visible, setVisible] = useState(true);
  const total = spotBalance + fundingBalance;
  const isPos = pnl24h >= 0;
  const mask = (s: string) => visible ? s : '••••••';

  return (
    <div className="mx-4 mt-4 rounded-3xl overflow-hidden border border-sage-500/20"
      style={{ background: tokens.ui.gradients.cardGlass, backdropFilter: 'blur(20px)' }}>
      <div className="h-px bg-gradient-to-r from-transparent via-sage-500/50 to-transparent" />
      <div className="px-5 pt-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-charcoal-500 uppercase tracking-widest font-medium">Total Balance</span>
          <button onClick={() => setVisible(v => !v)} className="w-8 h-8 flex items-center justify-center rounded-lg text-charcoal-500 hover:text-charcoal-300 hover:bg-midnight-800/60 transition-all">
            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        <p className="text-4xl font-bold font-mono text-charcoal-50 mb-1">{mask(fmt(total))}</p>
        <p className="text-sm text-charcoal-500 mb-1">USDT</p>
        <p className={`text-sm font-medium ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPos ? '+' : ''}{mask(fmt(pnl24h))} USDT (24h)
        </p>

        {/* Wallet breakdown */}
        <div className="grid grid-cols-2 gap-2 mt-4 mb-5">
          {[
            { label: 'Spot Wallet',    val: spotBalance },
            { label: 'Funding Wallet', val: fundingBalance },
          ].map(w => (
            <div key={w.label} className="bg-midnight-800/50 rounded-2xl px-3 py-2.5">
              <p className="text-xs text-charcoal-500 mb-1">{w.label}</p>
              <p className="text-sm font-semibold font-mono text-charcoal-200">{mask(fmt(w.val))} <span className="text-xs text-charcoal-600">USDT</span></p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Deposit',  icon: <ArrowDownLeft className="w-4 h-4" />, fn: onDeposit,  cls: 'bg-azure-600/80 hover:bg-azure-600 text-white' },
            { label: 'Withdraw', icon: <ArrowUpRight className="w-4 h-4" />,  fn: onWithdraw, cls: 'bg-amber-600/80 hover:bg-amber-600 text-white' },
            { label: 'Transfer', icon: <RefreshCw className="w-4 h-4" />,     fn: onTransfer, cls: 'bg-violet-600/80 hover:bg-violet-600 text-white' },
            { label: 'History',  icon: <History className="w-4 h-4" />,       fn: onHistory,  cls: 'bg-midnight-700 hover:bg-midnight-600 text-charcoal-300 border border-midnight-600' },
          ].map(btn => (
            <button key={btn.label} onClick={btn.fn}
              className={`flex flex-col items-center gap-1 py-2.5 rounded-2xl text-xs font-medium transition-all active:scale-95 ${btn.cls}`}>
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default WalletOverview;
