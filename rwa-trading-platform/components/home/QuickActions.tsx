'use client';
import { Gift, Users, TrendingUp, ArrowDownLeft, Grid } from 'lucide-react';

type ActionColor = 'violet' | 'azure' | 'emerald' | 'amber' | 'sage';

const actions: { icon: React.ElementType; label: string; color: ActionColor }[] = [
  { icon: Gift, label: 'Rewards Hub', color: 'violet' },
  { icon: Users, label: 'Referral', color: 'azure' },
  { icon: TrendingUp, label: 'Earn', color: 'emerald' },
  { icon: ArrowDownLeft, label: 'Deposit', color: 'amber' },
  { icon: Grid, label: 'More', color: 'sage' },
];

const colorClasses: Record<ActionColor, string> = {
  violet: 'bg-violet-500/15 text-violet-400',
  azure: 'bg-azure-500/15 text-azure-400',
  emerald: 'bg-emerald-500/15 text-emerald-400',
  amber: 'bg-amber-500/15 text-amber-400',
  sage: 'bg-sage-500/15 text-sage-400',
};

export default function QuickActions() {
  return (
    <div className="grid grid-cols-5 gap-3 px-4 mb-2">
      {actions.map((action) => (
        <button
          key={action.label}
          className="flex flex-col items-center gap-2 p-3 active:opacity-70 transition-opacity"
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[action.color]} active:scale-95 transition-transform`}>
            <action.icon size={24} />
          </div>
          <span className="text-xs font-medium text-midnight-400 text-center leading-tight">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
}
