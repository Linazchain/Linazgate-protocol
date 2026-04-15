'use client';
import React from 'react';
import { IconClock, IconShieldCheck, IconChevronRight } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import type { RampQuote } from '@/types/ramp';

const PROVIDER_NAME: Record<string, string> = {
  onramper:    'Onramper',
  moonpay:     'MoonPay',
  ramp_network:'Ramp Network',
  transak:     'Transak',
  binance_pay: 'Binance Pay',
  wire:        'Bank Wire',
  yellow_card: 'Yellow Card',
};

const PROVIDER_COLOR: Record<string, string> = {
  onramper:    '#60a5fa',
  moonpay:     '#a78bfa',
  ramp_network:'#34d399',
  transak:     '#f59e0b',
  wire:        '#9ca3af',
};

interface QuoteCardProps {
  quote:      RampQuote;
  selected:   boolean;
  isBest:     boolean;
  onSelect:   () => void;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote: q, selected, isBest, onSelect,
}) => {
  const color = PROVIDER_COLOR[q.provider] ?? 'var(--text-secondary)';
  return (
    <button
      onClick={onSelect}
      className="w-full p-4 rounded-2xl text-left transition-all active:scale-[0.98]"
      style={{
        background: selected ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
        border:     `1px solid ${selected ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'}`,
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          {/* Provider pill */}
          <span className="px-2.5 py-1 rounded-lg text-xs font-bold"
            style={{ background:`${color}18`, color, border:`1px solid ${color}30` }}>
            {PROVIDER_NAME[q.provider]}
          </span>
          {isBest && (
            <span className="px-2 py-0.5 rounded-lg text-xs font-semibold flex items-center gap-1"
              style={{ background:'rgba(52,211,153,0.12)', color:'var(--profit)' }}>
              <IconShieldCheck size={10} stroke={2}/> Best
            </span>
          )}
        </div>
        <div className="flex items-center gap-1" style={{ color:'var(--text-muted)' }}>
          <IconClock size={12} stroke={1.75}/>
          <Text variant="micro" color="tertiary">~{q.estimatedMins}m</Text>
        </div>
      </div>

      <Spacer size="3" />

      <div className="flex items-end justify-between">
        <div>
          <Text variant="micro" color="tertiary">You receive</Text>
          <Text variant="title" color="primary" numeric>
            {q.cryptoAmount.toFixed(q.cryptoAmount < 1 ? 6 : 4)} {q.cryptoSymbol}
          </Text>
        </div>
        <div className="text-right">
          <Text variant="micro" color="tertiary">Fee</Text>
          <Text variant="smallSemi" color={q.feePct < 1.5 ? 'profit' : 'secondary'} numeric>
            ${q.fee.toFixed(2)} ({q.feePct}%)
          </Text>
        </div>
      </div>

      {/* Payment methods */}
      <Spacer size="2" />
      <div className="flex flex-wrap gap-1.5">
        {(q.paymentMethods ?? []).map(m => (
          <span key={m} className="px-2 py-0.5 rounded text-xs"
            style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-muted)' }}>
            {m.replace('_', ' ')}
          </span>
        ))}
      </div>
    </button>
  );
};
export default QuoteCard;
