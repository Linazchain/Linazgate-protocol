'use client';
import React from 'react';
import {
  IconGift, IconUsers, IconTrendingUp,
  IconArrowBarToDown, IconLayoutGrid,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';

interface ActionDef {
  id:    string;
  label: string;
  icon:  React.ReactNode;
  color: string;
}

const ACTIONS: ActionDef[] = [
  { id: 'rewards',  label: 'Rewards',  icon: <IconGift       size={22} stroke={1.75} />, color: '#a78bfa' },
  { id: 'referral', label: 'Referral', icon: <IconUsers      size={22} stroke={1.75} />, color: '#60a5fa' },
  { id: 'earn',     label: 'Earn',     icon: <IconTrendingUp size={22} stroke={1.75} />, color: 'var(--profit)' },
  { id: 'deposit',  label: 'Deposit',  icon: <IconArrowBarToDown size={22} stroke={1.75} />, color: 'var(--text-primary)' },
  { id: 'more',     label: 'More',     icon: <IconLayoutGrid size={22} stroke={1.75} />, color: 'var(--text-muted)' },
];

interface QuickActionsProps { onAction: (id: string) => void; }

export const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => (
  <div className="grid grid-cols-5 px-2 py-3">
    {ACTIONS.map(a => (
      <button
        key={a.id}
        onClick={() => onAction(a.id)}
        className="flex flex-col items-center gap-2 py-2 rounded-xl active:scale-95 transition-transform"
        aria-label={a.label}
      >
        <span
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{
            background:           'rgba(255,255,255,0.05)',
            border:               '1px solid rgba(255,255,255,0.08)',
            backdropFilter:       'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            color:                 a.color,
          }}
        >
          {a.icon}
        </span>
        <Text variant="micro" color="tertiary" align="center">{a.label}</Text>
      </button>
    ))}
  </div>
);
export default QuickActions;
