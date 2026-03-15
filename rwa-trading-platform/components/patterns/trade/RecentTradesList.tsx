'use client';
import React from 'react';
import { Text } from '@/components/primitives';
import { useTradeStore } from '@/store';

const fmtTime = (ts: number) => {
  const d = new Date(ts);
  return `${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}`;
};

export const RecentTradesList: React.FC = () => {
  const { recentTrades } = useTradeStore();

  return (
    <div>
      <div className="flex items-center px-4 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <Text variant="micro" color="tertiary" className="flex-1">Pair</Text>
        <Text variant="micro" color="tertiary" className="w-24 text-right">Price</Text>
        <Text variant="micro" color="tertiary" className="w-20 text-right">Amount</Text>
        <Text variant="micro" color="tertiary" className="w-16 text-right">Time</Text>
      </div>
      {recentTrades.slice(0, 10).map(t => (
        <div
          key={t.id}
          className="flex items-center px-4 py-2.5"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
        >
          <div className="flex-1 flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: t.side === 'buy' ? 'var(--profit)' : 'var(--loss)' }}
            />
            <Text variant="caption" color="primary">{t.symbol}/USDT</Text>
          </div>
          <Text
            variant="caption" numeric
            color={t.side === 'buy' ? 'profit' : 'loss'}
            className="w-24 text-right"
          >
            ${t.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </Text>
          <Text variant="caption" color="secondary" numeric className="w-20 text-right">
            {t.quantity.toFixed(4)}
          </Text>
          <Text variant="micro" color="tertiary" className="w-16 text-right">
            {fmtTime(t.timestamp)}
          </Text>
        </div>
      ))}
    </div>
  );
};
export default RecentTradesList;
