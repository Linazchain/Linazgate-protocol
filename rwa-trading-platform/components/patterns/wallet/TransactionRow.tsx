'use client';
import React from 'react';
import {
  IconArrowBarToDown, IconCashBanknote,
  IconArrowsLeftRight, IconChartCandle, IconClock,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { Transaction } from '@/types/wallet';

const TYPE_META = {
  deposit:  { label:'Deposit',  icon:<IconArrowBarToDown  size={16} stroke={1.75}/>, color:'var(--profit)' },
  withdraw: { label:'Withdraw', icon:<IconCashBanknote    size={16} stroke={1.75}/>, color:'var(--loss)'   },
  trade:    { label:'Trade',    icon:<IconChartCandle     size={16} stroke={1.75}/>, color:'var(--info)'   },
  swap:     { label:'Swap',     icon:<IconArrowsLeftRight size={16} stroke={1.75}/>, color:'#a78bfa'       },
};

const STATUS_COLOR = {
  completed: 'var(--profit)',
  pending:   'var(--warning)',
  failed:    'var(--loss)',
};

const fmtDate = (ts: number): string => new Date(ts).toLocaleDateString('en-US', {
  month:'short', day:'numeric', hour:'2-digit', minute:'2-digit', hour12:false,
});

const fmt = (n: number) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 });

interface TransactionRowProps { tx: Transaction; }

export const TransactionRow: React.FC<TransactionRowProps> = ({ tx }) => {
  const meta   = TYPE_META[tx.type];
  const isIn   = tx.type === 'deposit';
  const isOut  = tx.type === 'withdraw';

  return (
    <div className="flex items-center gap-3 px-4 py-3.5"
      style={{ borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
      {/* Icon */}
      <span className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background:`${meta.color}18`, color:meta.color, border:`1px solid ${meta.color}28` }}>
        {meta.icon}
      </span>

      {/* Label + date */}
      <div className="flex-1 min-w-0">
        <Text variant="smallSemi" color="primary">
          {tx.note ?? `${meta.label} ${tx.symbol}`}
        </Text>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Text variant="micro" color="tertiary">{fmtDate(tx.timestamp)}</Text>
          {tx.status !== 'completed' && (
            <span className="px-1.5 py-0.5 rounded text-xs font-medium"
              style={{ background:`${STATUS_COLOR[tx.status]}18`, color:STATUS_COLOR[tx.status], fontSize:10 }}>
              {tx.status}
            </span>
          )}
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <Text variant="smallSemi" numeric
          color={isIn ? 'profit' : isOut ? 'loss' : 'primary'}>
          {isIn ? '+' : isOut ? '-' : ''}{fmt(tx.amount)} {tx.symbol}
        </Text>
        <Text variant="micro" color="tertiary" numeric>
          ${tx.valueUsdt.toLocaleString('en-US', { maximumFractionDigits:2 })}
        </Text>
      </div>
    </div>
  );
};
export default TransactionRow;
