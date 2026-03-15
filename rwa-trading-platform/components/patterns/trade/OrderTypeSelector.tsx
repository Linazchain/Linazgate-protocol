'use client';
import React from 'react';
import { useTradeStore } from '@/store';
import type { OrderType } from '@/types/trade';

const TYPES: { id: OrderType; label: string }[] = [
  { id: 'market', label: 'Market' },
  { id: 'limit',  label: 'Limit'  },
  { id: 'stop',   label: 'Stop'   },
];

export const OrderTypeSelector: React.FC = () => {
  const { orderType, setOrderType } = useTradeStore();
  return (
    <div className="flex items-center gap-2">
      {TYPES.map(t => {
        const on = orderType === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setOrderType(t.id)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all active:scale-95"
            style={{
              background: on ? 'rgba(255,255,255,0.10)' : 'transparent',
              color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
              border:     `1px solid ${on ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
};
export default OrderTypeSelector;
