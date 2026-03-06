'use client';
import { X } from 'lucide-react';

export default function PromoBanner() {
  return (
    <div className="mx-4 mb-4 p-4 rounded-xl bg-gradient-to-br from-violet-500/20 to-azure-500/20 backdrop-blur-sm border border-violet-500/30 relative">
      {/* Close Button */}
      <button
        className="absolute top-3 right-3 w-6 h-6 rounded-md bg-black/20 flex items-center justify-center text-midnight-300 hover:bg-black/30 active:scale-95 transition-all"
        aria-label="Close banner"
      >
        <X size={14} />
      </button>

      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-violet-500/30 flex items-center justify-center">
            <span className="text-lg">💎</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-charcoal-50 mb-1">
            ETH Flexible Product Special
          </h3>
          <p className="text-xs font-normal text-violet-300">
            Enjoy 5% Bonus APR & Share $30K in SXT
          </p>
        </div>

        {/* CTA Button */}
        <button className="px-4 py-2 bg-violet-500/30 hover:bg-violet-500/40 border border-violet-500/40 rounded-lg text-xs font-semibold text-violet-200 whitespace-nowrap active:scale-95 transition-all">
          Join
        </button>
      </div>

      {/* Carousel Indicators */}
      <div className="flex gap-1.5 justify-center mt-3">
        <div className="w-4.5 h-1 rounded-full bg-white/80" />
        <div className="w-1.5 h-1 rounded-full bg-white/30" />
        <div className="w-1.5 h-1 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
