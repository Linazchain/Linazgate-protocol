'use client';
import React from 'react';

export type OrderType = 'market' | 'limit' | 'stop-limit';

interface OrderTypeSelectorProps { active: OrderType; onChange: (t: OrderType) => void; }

const types: { id: OrderType; label: string }[] = [
  { id: 'market',     label: 'Market' },
  { id: 'limit',      label: 'Limit' },
  { id: 'stop-limit', label: 'Stop-Limit' },
];

export const OrderTypeSelector: React.FC<OrderTypeSelectorProps> = ({ active, onChange }) => (
  <div className="flex gap-1 px-4 py-2">
    {types.map(t => (
      <button key={t.id} onClick={() => onChange(t.id)}
        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
          active === t.id
            ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
            : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent'
        }`}>
        {t.label}
      </button>
    ))}
  </div>
);
export default OrderTypeSelector;
