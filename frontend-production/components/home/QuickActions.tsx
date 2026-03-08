import { Gift, Users, TrendingUp, ArrowDownLeft, Grid } from 'lucide-react';

const actions = [
  { icon: Gift, label: 'Rewards Hub', color: 'bg-violet-500/15 text-violet-400' },
  { icon: Users, label: 'Referral', color: 'bg-azure-500/15 text-azure-400' },
  { icon: TrendingUp, label: 'Earn', color: 'bg-emerald-500/15 text-emerald-400' },
  { icon: ArrowDownLeft, label: 'Deposit', color: 'bg-amber-500/15 text-amber-400' },
  { icon: Grid, label: 'More', color: 'bg-sage-500/15 text-sage-400' },
];

export function QuickActions() {
  return (
    <div className="grid grid-cols-5 gap-3 px-4 mb-2">
      {actions.map((action) => (
        <button key={action.label} className="flex flex-col items-center gap-2 p-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color} active:scale-95 transition-transform`}>
            <action.icon size={24} />
          </div>
          <span className="text-xs font-medium text-midnight-400 text-center">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
