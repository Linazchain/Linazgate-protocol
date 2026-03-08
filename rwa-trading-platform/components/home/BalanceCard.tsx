'use client';
import tokens from '@/design-system/tailwind-tokens';
import React, { useState } from 'react';
import { Eye, EyeOff, ChevronDown, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { Badge } from '@/components/shared/Badge';

interface BalanceCardProps {
  totalBalance: number;
  fiatEquivalent: number;
  pnl24h: number;
  pnl24hPercent: number;
  currency?: string;
  onAddFunds: () => void;
  onExpandBalance: () => void;
  isConnected?: boolean;
}

const fmt = (n: number, decimals = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

export const BalanceCard: React.FC<BalanceCardProps> = ({
  totalBalance,
  fiatEquivalent,
  pnl24h,
  pnl24hPercent,
  currency = 'USD',
  onAddFunds,
  onExpandBalance,
  isConnected = true,
}) => {
  const [visible, setVisible] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const isProfit = pnl24h >= 0;

  const mask = (val: string) => visible ? val : '••••••';

  const handleExpand = () => {
    setExpanded(e => !e);
    onExpandBalance();
  };

  return (
    <div
      className="mx-4 mt-4 rounded-3xl overflow-hidden"
      style={{
        background: tokens.ui.gradients.cardGlass,
        backdropFilter: 'blur(20px)',
        border: `1px solid ${tokens.ui.borders.glassStrong}`,
        boxShadow: tokens.ui.glowShadow,
      }}
    >
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-sage-500/50 to-transparent" />

      <div className="px-5 pt-5 pb-6">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {/* Status dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sage-500" />
            </span>
            <span className="text-xs text-charcoal-500 font-medium uppercase tracking-widest">
              {isConnected ? 'Portfolio' : 'Not Connected'}
            </span>
          </div>

          {/* Visibility toggle */}
          <button
            onClick={() => setVisible(v => !v)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-charcoal-500 hover:text-charcoal-300 hover:bg-midnight-800/60 transition-all"
            aria-label={visible ? 'Hide balance' : 'Show balance'}
          >
            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        {/* Balance */}
        <div className="mb-1">
          <p className="text-xs text-charcoal-500 mb-1 uppercase tracking-wider">Total Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-charcoal-50 tracking-tight font-mono">
              {mask(`${fmt(totalBalance, 4)}`)}
            </span>
            <span className="text-sm text-charcoal-500 font-medium">USDT</span>
          </div>
          <p className="text-sm text-charcoal-500 mt-1">
            ≈ {currency} {mask(fmt(fiatEquivalent))}
          </p>
        </div>

        {/* PNL row */}
        <button
          onClick={handleExpand}
          className="flex items-center gap-2 mt-3 group"
        >
          <Badge variant={isProfit ? 'success' : 'danger'} size="sm">
            <span className="flex items-center gap-1">
              {isProfit
                ? <TrendingUp className="w-3 h-3" />
                : <TrendingDown className="w-3 h-3" />}
              {isProfit ? '+' : ''}{mask(fmt(pnl24hPercent))}%
            </span>
          </Badge>
          <span className={`text-xs font-medium ${isProfit ? 'text-emerald-400' : 'text-red-400'}`}>
            {isProfit ? '+' : ''}{mask(`${fmt(pnl24h)}`)} USDT (24h)
          </span>
          <ChevronDown className={`w-3.5 h-3.5 text-charcoal-600 transition-transform duration-200 group-hover:text-charcoal-400 ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {/* Expanded breakdown */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-midnight-700/60 grid grid-cols-2 gap-3 animate-fade-in">
            {[
              { label: 'Spot Wallet',    value: mask(fmt(totalBalance * 0.72, 4)), sub: 'USDT' },
              { label: 'Funding Wallet', value: mask(fmt(totalBalance * 0.28, 4)), sub: 'USDT' },
              { label: '7d PNL',         value: mask(`${isProfit ? '+' : ''}${fmt(pnl24h * 3.2)}`), sub: 'USDT', color: isProfit ? 'text-emerald-400' : 'text-red-400' },
              { label: '30d PNL',        value: mask(`${isProfit ? '+' : ''}${fmt(pnl24h * 11.4)}`), sub: 'USDT', color: isProfit ? 'text-emerald-400' : 'text-red-400' },
            ].map(item => (
              <div key={item.label} className="bg-midnight-800/50 rounded-xl px-3 py-2.5">
                <p className="text-xs text-charcoal-500 mb-1">{item.label}</p>
                <p className={`text-sm font-semibold font-mono ${item.color || 'text-charcoal-100'}`}>
                  {item.value} <span className="text-xs font-normal text-charcoal-600">{item.sub}</span>
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Add Funds CTA */}
        <div className="mt-5">
          <Button
            variant="amber"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={onAddFunds}
            className="px-6"
          >
            Add Funds
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
