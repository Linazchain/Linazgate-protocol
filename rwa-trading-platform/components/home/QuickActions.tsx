'use client';
import tokens from '@/design-system/tailwind-tokens';
import React from 'react';
import { Gift, Users, TrendingUp, ArrowDownLeft, LayoutGrid } from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  bg: string;
  iconColor: string;
  glow: string;
}

const actions: QuickAction[] = [
  {
    id: 'rewards',
    label: 'Rewards Hub',
    icon: <Gift className="w-5 h-5" />,
    bg: tokens.rgba.violet.bg15,
    iconColor: 'text-violet-400',
    glow: `hover:shadow-[0_0_16px_${tokens.rgba.violet.glow25}]`,
  },
  {
    id: 'referral',
    label: 'Referral',
    icon: <Users className="w-5 h-5" />,
    bg: tokens.rgba.azure.bg15,
    iconColor: 'text-azure-400',
    glow: `hover:shadow-[0_0_16px_${tokens.rgba.azure.glow25}]`,
  },
  {
    id: 'earn',
    label: 'Earn',
    icon: <TrendingUp className="w-5 h-5" />,
    bg: tokens.rgba.emerald.bg15,
    iconColor: 'text-emerald-400',
    glow: `hover:shadow-[0_0_16px_${tokens.rgba.emerald.glow25}]`,
  },
  {
    id: 'deposit',
    label: 'Deposit',
    icon: <ArrowDownLeft className="w-5 h-5" />,
    bg: tokens.rgba.amber.bg15,
    iconColor: 'text-amber-400',
    glow: `hover:shadow-[0_0_16px_${tokens.rgba.amber.glow25}]`,
  },
  {
    id: 'more',
    label: 'More',
    icon: <LayoutGrid className="w-5 h-5" />,
    bg: tokens.rgba.sage.bg15,
    iconColor: 'text-sage-400',
    glow: `hover:shadow-[0_0_16px_${tokens.rgba.sage.glow25}]`,
  },
];

interface QuickActionsProps {
  onAction: (id: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => (
  <div className="px-4 mt-5">
    <div className="flex items-center justify-between">
      {actions.map(action => (
        <button
          key={action.id}
          onClick={() => onAction(action.id)}
          className={`flex flex-col items-center gap-2 active:scale-90 transition-all duration-200 ${action.glow}`}
        >
          {/* Icon container */}
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 transition-all duration-200 ${action.iconColor}`}
            style={{ background: action.bg }}
          >
            {action.icon}
          </div>
          {/* Label */}
          <span className="text-[10px] text-charcoal-500 font-medium text-center leading-tight max-w-[52px]">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  </div>
);

export default QuickActions;
