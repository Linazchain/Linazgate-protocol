'use client';
import React from 'react';
import { IconArrowBarToDown, IconCashBanknote, IconArrowsLeftRight, IconChartBar } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { usePortfolioStore, useUIStore } from '@/store';

interface WalletBalanceCardProps {
  onDeposit:  () => void;
  onWithdraw: () => void;
  onSwap:     () => void;
  onHistory:  () => void;
}

const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

interface ActionProps { icon: React.ReactNode; label: string; onPress: () => void; }
const Action: React.FC<ActionProps> = ({ icon, label, onPress }) => (
  <button onClick={onPress}
    className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
    aria-label={label}
  >
    <span className="w-11 h-11 rounded-2xl flex items-center justify-center"
      style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.10)', color:'var(--text-primary)' }}>
      {icon}
    </span>
    <Text variant="micro" color="tertiary">{label}</Text>
  </button>
);

export const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({
  onDeposit, onWithdraw, onSwap, onHistory,
}) => {
  const { portfolio }                       = usePortfolioStore();
  const { balancesVisible, toggleBalances } = useUIStore();
  const mask = (v: string) => balancesVisible ? v : '••••••';

  return (
    <div className="mx-4 mt-3 p-5 rounded-3xl"
      style={{
        background:           'rgba(20,20,20,0.65)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border:               '1px solid rgba(255,255,255,0.10)',
        boxShadow:            '0 25px 50px -12px rgba(0,0,0,0.70)',
      }}
    >
      <Text variant="caption" color="tertiary">Total Balance</Text>
      <Spacer size="2" />
      <Text variant="display" color="primary" numeric>{mask(`$${fmt(portfolio.totalValueUsdt)}`)}</Text>
      <Spacer size="1" />
      <Text variant="small" color="tertiary" numeric>{mask(`≈ ₹${fmt(portfolio.totalValueLocal ?? 0)}`)}</Text>
      <Spacer size="1" />
      <div className="flex items-center gap-2">
        <Text variant="caption" color={portfolio.pnl24h >= 0 ? 'profit' : 'loss'} numeric>
          {portfolio.pnl24h >= 0 ? '+' : ''}{fmt(portfolio.pnl24h)} USDT
        </Text>
        <Text variant="caption" color="tertiary">today</Text>
      </div>
      <Spacer size="5" />
      <div className="flex justify-around">
        <Action icon={<IconArrowBarToDown size={20} stroke={1.75} />} label="Deposit"  onPress={onDeposit}  />
        <Action icon={<IconCashBanknote  size={20} stroke={1.75} />} label="Withdraw" onPress={onWithdraw} />
        <Action icon={<IconArrowsLeftRight size={20} stroke={1.75} />} label="Swap"   onPress={onSwap}     />
        <Action icon={<IconChartBar      size={20} stroke={1.75} />} label="History"  onPress={onHistory}  />
      </div>
    </div>
  );
};
export default WalletBalanceCard;
