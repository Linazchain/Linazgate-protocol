'use client';
import React from 'react';
import {
  IconArrowBarToDown, IconCashBanknote,
  IconArrowsLeftRight, IconChartCandle,
} from '@tabler/icons-react';
import type { TxFilter } from '@/types/wallet';

const FILTERS: { id: TxFilter; label: string; icon?: React.ReactNode }[] = [
  { id:'all',      label:'All'      },
  { id:'deposit',  label:'Deposit',  icon:<IconArrowBarToDown   size={12} stroke={2}/> },
  { id:'withdraw', label:'Withdraw', icon:<IconCashBanknote     size={12} stroke={2}/> },
  { id:'trade',    label:'Trade',    icon:<IconChartCandle      size={12} stroke={2}/> },
  { id:'swap',     label:'Swap',     icon:<IconArrowsLeftRight  size={12} stroke={2}/> },
];

interface TxFilterBarProps { active: TxFilter; onChange: (f: TxFilter) => void; }

export const TxFilterBar: React.FC<TxFilterBarProps> = ({ active, onChange }) => (
  <div className="flex gap-2 px-4 py-2 overflow-x-auto" style={{ scrollbarWidth:'none' }}>
    {FILTERS.map(f => {
      const on = active === f.id;
      return (
        <button key={f.id} onClick={() => onChange(f.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl whitespace-nowrap text-xs font-medium transition-all active:scale-95 flex-shrink-0"
          style={{
            background: on ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
            color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
            border:     `1px solid ${on ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)'}`,
          }}
        >
          {f.icon}{f.label}
        </button>
      );
    })}
  </div>
);
export default TxFilterBar;
