'use client';
import React, { useState } from 'react';
import {
  IconEye, IconEyeOff, IconChevronDown,
  IconCirclePlus, IconArrowBarToDown, IconCashBanknote, IconArrowsExchange,
} from '@tabler/icons-react';
import { Text, Spacer, Divider } from '@/components/primitives';
import { ChangeIndicator } from '@/components/patterns/shared';
import { usePortfolioStore, useUIStore } from '@/store';

interface BalanceCardProps {
  onAddFunds:  () => void;
  onDeposit?:  () => void;
  onWithdraw?: () => void;
  onSwap?:     () => void;
}

const fmt = (n: number, d = 2) =>
  n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

interface IconActionProps {
  icon:    React.ReactNode;
  label:   string;
  onPress: () => void;
}

const IconAction: React.FC<IconActionProps> = ({ icon, label, onPress }) => (
  <button
    onClick={onPress}
    className="flex flex-col items-center gap-2 active:scale-95 transition-transform"
    aria-label={label}
  >
    <span
      className="w-12 h-12 rounded-2xl flex items-center justify-center"
      style={{
        background:           'rgba(255,255,255,0.06)',
        border:               '1px solid rgba(255,255,255,0.10)',
        backdropFilter:       'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        color:                'var(--text-primary)',
      }}
    >
      {icon}
    </span>
    <Text variant="micro" color="tertiary" align="center">{label}</Text>
  </button>
);

export const BalanceCard: React.FC<BalanceCardProps> = ({
  onAddFunds, onDeposit, onWithdraw, onSwap,
}) => {
  const { portfolio }                       = usePortfolioStore();
  const { balancesVisible, toggleBalances } = useUIStore();
  const [expanded, setExpanded]             = useState(false);
  const profit = portfolio.pnl24h >= 0;
  const mask   = (v: string) => balancesVisible ? v : '••••••';

  return (
    <div
      className="mx-4 mt-3 p-5"
      style={{
        background:           'rgba(20,20,20,0.65)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border:               '1px solid rgba(255,255,255,0.10)',
        boxShadow:            '0 25px 50px -12px rgba(0,0,0,0.70)',
        borderRadius:         '28px',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Text variant="caption" color="tertiary">Est. Total Value (USDT)</Text>
        <button
          onClick={toggleBalances}
          className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
          style={{ color: 'var(--text-muted)' }}
          aria-label={balancesVisible ? 'Hide balances' : 'Show balances'}
        >
          {balancesVisible
            ? <IconEye size={16} stroke={1.75} />
            : <IconEyeOff size={16} stroke={1.75} />
          }
        </button>
      </div>

      <Text variant="display" color="primary" numeric>
        {mask(fmt(portfolio.totalValueUsdt))}
      </Text>
      <Spacer size="1" />
      <Text variant="small" color="tertiary" numeric>
        {mask(`≈ ₹${fmt(portfolio.totalValueLocal ?? 0)}`)}
      </Text>
      <Spacer size="4" />

      {/* PNL */}
      <button
        className="flex items-center gap-2 w-full text-left"
        onClick={() => setExpanded(e => !e)}
        aria-expanded={expanded}
      >
        <Text variant="caption" color="tertiary">Today's PNL</Text>
        <Text variant="captionMedium" color={profit ? 'profit' : 'loss'} numeric>
          {mask(`${profit ? '+' : ''}${fmt(portfolio.pnl24h)} USDT`)}
        </Text>
        <ChangeIndicator value={portfolio.pnl24hPct} size="sm" />
        <span className="ml-auto" style={{ color: 'var(--text-muted)' }}>
          <IconChevronDown
            size={14} stroke={1.75}
            style={{ transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }}
          />
        </span>
      </button>

      {expanded && (
        <div className="mt-3 animate-fade-up">
          <Divider strength="subtle" spacing="sm" />
          <div className="grid grid-cols-2 gap-2 mt-3">
            {[
              { label: 'Spot',    value: fmt(portfolio.totalValueUsdt * 0.72) },
              { label: 'Funding', value: fmt(portfolio.totalValueUsdt * 0.28) },
              { label: '7d PNL',  value: `${portfolio.pnl7d  >= 0 ? '+' : ''}${fmt(portfolio.pnl7d)}`,  isChange: true, pos: portfolio.pnl7d  >= 0 },
              { label: '30d PNL', value: `${portfolio.pnl30d >= 0 ? '+' : ''}${fmt(portfolio.pnl30d)}`, isChange: true, pos: portfolio.pnl30d >= 0 },
            ].map(item => (
              <div key={item.label} className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <Text variant="micro" color="tertiary">{item.label}</Text>
                <Text variant="smallSemi" color={item.isChange ? (item.pos ? 'profit' : 'loss') : 'primary'} numeric>
                  {mask(item.value)}
                </Text>
              </div>
            ))}
          </div>
        </div>
      )}

      <Spacer size="5" />

      <div className="flex justify-around">
        <IconAction icon={<IconCirclePlus size={20} stroke={1.75} />}             label="Add"      onPress={onAddFunds}            />
        <IconAction icon={<IconArrowBarToDown size={20} stroke={1.75} />}        label="Deposit"  onPress={onDeposit  ?? onAddFunds} />
        <IconAction icon={<IconCashBanknote size={20} stroke={1.75} />}          label="Withdraw" onPress={onWithdraw ?? onAddFunds} />
        <IconAction icon={<IconArrowsExchange size={20} stroke={1.75} />}  label="Swap"     onPress={onSwap     ?? onAddFunds} />
      </div>
    </div>
  );
};
export default BalanceCard;
