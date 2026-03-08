import { X } from 'lucide-react';

export function PromoBanner() {
  return (
    <div className="mx-4 mb-4 p-4 rounded-xl bg-gradient-to-br from-violet-500/20 to-azure-500/20 backdrop-blur-sm border border-violet-500/30 relative">
      <button className="absolute top-3 right-3 w-6 h-6 rounded-md bg-black/20 flex items-center justify-center text-midnight-300"><X size={14} /></button>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0"><span className="text-lg">💎</span></div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-charcoal-50 mb-1">RWA Trading Special</h3>
          <p className="text-xs text-violet-300">Trade with 0% fees this week</p>
        </div>
        <button className="px-4 py-2 bg-violet-500/30 border border-violet-500/40 rounded-lg text-xs font-semibold text-violet-200 active:scale-95 transition-all">Join</button>
      </div>
      <div className="flex gap-1.5 justify-center mt-3">
        <div className="w-4 h-1 rounded-full bg-white/80" />
        <div className="w-1.5 h-1 rounded-full bg-white/30" />
        <div className="w-1.5 h-1 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
