'use client';
import React from 'react';
import { Text } from '@/components/primitives';
import type { FiatCurrency } from '@/types/ramp';

const CURRENCIES: FiatCurrency[] = ['USD','EUR','GBP','INR','AED'];
const QUICK_AMOUNTS = [50, 100, 250, 500, 1000];

interface AmountInputProps {
  amount:     number;
  currency:   FiatCurrency;
  onChange:   (a: number) => void;
  onCurrency: (c: FiatCurrency) => void;
}

export const AmountInput: React.FC<AmountInputProps> = ({
  amount, currency, onChange, onCurrency,
}) => (
  <div className="flex flex-col gap-3">
    {/* Main input */}
    <div className="flex items-center gap-3 h-16 px-4 rounded-2xl"
      style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)' }}>
      <Text variant="heading2" color="tertiary" as="span">
        {currency === 'USD' ? '$' : currency === 'EUR' ? '€' : currency === 'GBP' ? '£' : currency === 'INR' ? '₹' : 'د.إ'}
      </Text>
      <input
        type="number" value={amount || ''}
        onChange={e => onChange(parseFloat(e.target.value) || 0)}
        placeholder="0"
        className="flex-1 bg-transparent text-3xl font-bold outline-none tabular"
        style={{ color:'var(--text-primary)' }}
      />
      {/* Currency selector */}
      <select
        value={currency}
        onChange={e => onCurrency(e.target.value as FiatCurrency)}
        className="bg-transparent text-sm font-semibold outline-none cursor-pointer"
        style={{ color:'var(--text-secondary)' }}
      >
        {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>

    {/* Quick amounts */}
    <div className="flex gap-2">
      {QUICK_AMOUNTS.map(a => (
        <button key={a} onClick={() => onChange(a)}
          className="flex-1 py-1.5 rounded-xl text-xs font-medium transition-all active:scale-95"
          style={{
            background: amount === a ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.05)',
            color:      amount === a ? 'var(--text-primary)'    : 'var(--text-muted)',
            border:     `1px solid ${amount === a ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.06)'}`,
          }}>
          ${a}
        </button>
      ))}
    </div>
  </div>
);
export default AmountInput;
