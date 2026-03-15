'use client';
import React, { useState } from 'react';
import { IconX, IconBolt, IconTrophy, IconTrendingUp, IconChevronRight } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';

interface Promo {
  id:       string;
  icon:     React.ReactNode;
  title:    string;
  subtitle: string;
  accent:   string;
}

const PROMOS: Promo[] = [
  {
    id:       'eth-apr',
    icon:     <IconBolt size={18} stroke={1.75} />,
    title:    'ETH Flexible — 5% Bonus APR',
    subtitle: 'Share $30,000 in SXT rewards this month',
    accent:   'var(--profit)',
  },
  {
    id:       'tournament',
    icon:     <IconTrophy size={18} stroke={1.75} />,
    title:    'Trade & Win Tournament',
    subtitle: 'Top 100 traders share $100K prize pool',
    accent:   'var(--text-primary)',
  },
  {
    id:       'listings',
    icon:     <IconTrendingUp size={18} stroke={1.75} />,
    title:    'New RWA Listings This Week',
    subtitle: 'Gold, Silver and Real Estate tokens live',
    accent:   'var(--profit)',
  },
];

interface PromoBannerProps { onCta: (id: string) => void; }

export const PromoBanner: React.FC<PromoBannerProps> = ({ onCta }) => {
  const [index,     setIndex]     = useState(0);
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  const promo = PROMOS[index];

  return (
    <div className="mx-4 p-4 relative"
      style={{
        background:           'rgba(20,20,20,0.65)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border:               '1px solid rgba(255,255,255,0.10)',
        borderRadius:         '20px',
      }}
    >
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center"
        style={{ color: 'var(--text-muted)' }}
        aria-label="Dismiss"
      >
        <IconX size={14} stroke={1.75} />
      </button>

      <div className="flex items-center gap-3 pr-8">
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border:     '1px solid rgba(255,255,255,0.10)',
            color:       promo.accent,
          }}
        >
          {promo.icon}
        </span>
        <div className="flex-1 min-w-0">
          <Text variant="smallSemi" color="primary" truncate>{promo.title}</Text>
          <Spacer size="0.5" />
          <Text variant="caption" color="tertiary" truncate>{promo.subtitle}</Text>
        </div>
        <button
          onClick={() => onCta(promo.id)}
          className="w-8 h-8 flex items-center justify-center rounded-xl flex-shrink-0"
          style={{ color: 'var(--text-muted)' }}
          aria-label={`Go to ${promo.title}`}
        >
          <IconChevronRight size={16} stroke={1.75} />
        </button>
      </div>

      {PROMOS.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3">
          {PROMOS.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`Promo ${i + 1}`}
              className="rounded-full transition-all duration-200"
              style={{ width: i === index ? 16 : 6, height: 6, background: i === index ? 'rgba(255,255,255,0.60)' : 'rgba(255,255,255,0.20)' }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default PromoBanner;
