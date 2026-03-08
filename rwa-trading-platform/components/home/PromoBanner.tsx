'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { X, Zap, Star, Gift } from 'lucide-react';
import { Button } from '@/components/shared/Button';

interface Promo {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  gradient: string;
  borderColor: string;
  cta: string;
}

const promos: Promo[] = [
  {
    id: 'staking',
    icon: <Zap className="w-8 h-8 text-violet-300" />,
    title: 'Earn up to 18% APY',
    subtitle: 'Stake RWA tokens and earn passive rewards every day.',
    gradient: 'from-violet-900/60 to-midnight-900/80',
    borderColor: 'border-violet-500/30',
    cta: 'Start Earning',
  },
  {
    id: 'referral',
    icon: <Star className="w-8 h-8 text-amber-300" />,
    title: 'Refer & Earn 30%',
    subtitle: 'Invite friends and earn 30% of their trading fees forever.',
    gradient: 'from-amber-900/40 to-midnight-900/80',
    borderColor: 'border-amber-500/30',
    cta: 'Get Referral Link',
  },
  {
    id: 'bonus',
    icon: <Gift className="w-8 h-8 text-sage-300" />,
    title: '$100 Welcome Bonus',
    subtitle: 'Deposit $500+ and receive a $100 trading credit instantly.',
    gradient: 'from-sage-900/60 to-midnight-900/80',
    borderColor: 'border-sage-500/30',
    cta: 'Claim Bonus',
  },
];

interface PromoBannerProps {
  onJoin: (promoId: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onJoin }) => {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = promos.filter(p => !dismissed.includes(p.id));

  const advance = useCallback(() => {
    setCurrent(c => (c + 1) % (visible.length || 1));
  }, [visible.length]);

  useEffect(() => {
    if (visible.length <= 1) return;
    const t = setInterval(advance, 5000);
    return () => clearInterval(t);
  }, [advance, visible.length]);

  if (visible.length === 0) return null;

  const promo = visible[current % visible.length];

  const dismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissed(d => [...d, promo.id]);
    setCurrent(c => Math.max(0, c - 1));
  };

  return (
    <div className="px-4 mt-4">
      {/* Banner card */}
      <div
        className={`relative rounded-2xl overflow-hidden border ${promo.borderColor} cursor-pointer active:scale-[0.98] transition-all duration-200`}
        style={{ background: `linear-gradient(135deg, ${promo.gradient.replace('from-', '').replace('to-', '')})` }}
        onClick={() => onJoin(promo.id)}
      >
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />

        <div className="relative flex items-center gap-4 px-4 py-4">
          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/10">
            {promo.icon}
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-charcoal-50 leading-tight">{promo.title}</p>
            <p className="text-xs text-charcoal-400 mt-0.5 leading-relaxed line-clamp-2">{promo.subtitle}</p>
          </div>

          {/* CTA */}
          <div className="flex-shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={e => { e.stopPropagation(); onJoin(promo.id); }}
              className="text-xs whitespace-nowrap"
            >
              {promo.cta}
            </Button>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-charcoal-400 hover:text-charcoal-100 transition-colors z-10"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Carousel dots */}
        {visible.length > 1 && (
          <div className="flex justify-center gap-1.5 pb-3">
            {visible.map((_, i) => (
              <button
                key={i}
                onClick={e => { e.stopPropagation(); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === current % visible.length
                    ? 'w-4 h-1.5 bg-charcoal-100'
                    : 'w-1.5 h-1.5 bg-charcoal-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PromoBanner;
