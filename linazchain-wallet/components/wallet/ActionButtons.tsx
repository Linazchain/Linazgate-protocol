import { ArrowUpRight, ArrowDownLeft, Repeat } from 'lucide-react';

export default function ActionButtons() {
  const actions = [
    { label: 'Deposit', icon: ArrowDownLeft, color: 'text-emerald-500' },
    { label: 'Withdraw', icon: ArrowUpRight, color: 'text-rose-500' },
    { label: 'Transfer', icon: Repeat, color: 'text-amber-500' }
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {actions.map((btn) => (
        <button key={btn.label} className="flex flex-col items-center gap-2 group">
          <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-center group-hover:border-amber-500/50 transition-all">
            <btn.icon size={20} className={btn.color} />
          </div>
          <span className="text-[10px] font-black text-neutral-500 uppercase tracking-tighter">{btn.label}</span>
        </button>
      ))}
    </div>
  );
}
