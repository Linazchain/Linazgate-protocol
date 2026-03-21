'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  IconArrowBarToDown, IconCashBanknote,
  IconArrowsLeftRight, IconChartCandle,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { Transaction } from '@/types/wallet';

const STATUS_COLOR: Record<string, string> = {
  completed: 'var(--profit)',
  pending:   'var(--warning)',
  failed:    'var(--loss)',
};

const fmtDate = (ts: number): string => {
  const d      = new Date(ts);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}`;
};

const fmt = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits:2, maximumFractionDigits:6 });

const ICON: Record<string, React.ReactNode> = {
  deposit:  <IconArrowBarToDown  size={16} stroke={1.75}/>,
  withdraw: <IconCashBanknote    size={16} stroke={1.75}/>,
  trade:    <IconChartCandle     size={16} stroke={1.75}/>,
  swap:     <IconArrowsLeftRight size={16} stroke={1.75}/>,
};

const COLOR: Record<string, string> = {
  deposit:  'var(--profit)',
  withdraw: 'var(--loss)',
  trade:    'var(--info)',
  swap:     '#a78bfa',
};

const LABEL: Record<string, string> = {
  deposit:'Deposit', withdraw:'Withdraw', trade:'Trade', swap:'Swap',
};

interface TransactionRowProps { tx: Transaction; }

export const TransactionRow: React.FC<TransactionRowProps> = ({ tx }) => {
  const router = useRouter();
  const color  = COLOR[tx.type]  ?? 'var(--text-muted)';
  const isIn   = tx.type === 'deposit';
  const isOut  = tx.type === 'withdraw';

  return (
    <button
      onClick={() => router.push(`/transaction/${tx.id}`)}
      className="w-full flex items-center gap-3 px-4 py-3.5 transition-colors active:bg-white/03 text-left"
      style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}
      aria-label={`${LABEL[tx.type] ?? tx.type} ${tx.amount} ${tx.symbol} — ${tx.status}`}
    >
      <span className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background:`${color}18`, color, border:`1px solid ${color}28` }}>
        {ICON[tx.type]}
      </span>
      <div className="flex-1 min-w-0">
        <Text variant="smallSemi" color="primary">
          {tx.note ?? `${LABEL[tx.type] ?? tx.type} ${tx.symbol}`}
        </Text>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Text variant="micro" color="tertiary">{fmtDate(tx.timestamp)}</Text>
          {tx.status !== 'completed' && (
            <span className="px-1.5 py-0.5 rounded font-medium"
              style={{ fontSize:10, background:`${STATUS_COLOR[tx.status]}18`, color:STATUS_COLOR[tx.status] }}>
              {tx.status}
            </span>
          )}
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <Text variant="smallSemi" numeric
          color={isIn ? 'profit' : isOut ? 'loss' : 'primary'}>
          {isIn?'+':isOut?'-':''}{fmt(tx.amount)} {tx.symbol}
        </Text>
        <Text variant="micro" color="tertiary" numeric>
          ${tx.valueUsdt.toLocaleString('en-US', { maximumFractionDigits:2 })}
        </Text>
      </div>
    </button>
  );
};
export default TransactionRow;
