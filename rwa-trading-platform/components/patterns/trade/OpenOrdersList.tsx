'use client';
import React from 'react';
import { IconX } from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import { useTradeStore } from '@/store';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconClipboardList } from '@tabler/icons-react';

const fmtDate = (ts: number) =>
  (() => {
  const d = new Date(ts);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}`;
})();

export const OpenOrdersList: React.FC = () => {
  const { openOrders, cancelOrder } = useTradeStore();

  if (!openOrders.length) return (
    <EmptyState
      icon={<IconClipboardList size={28} stroke={1.5} />}
      title="No open orders"
      description="Your active limit orders will appear here"
    />
  );

  return (
    <div>
      {openOrders.map(order => {
        const fillPct = (order.filled / order.quantity) * 100;
        return (
          <div
            key={order.id}
            className="mx-4 mb-3 p-4 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <Text variant="smallSemi" color="primary">{order.symbol}/USDT</Text>
                  <span
                    className="px-2 py-0.5 rounded-md text-xs font-medium"
                    style={{
                      background: order.side === 'buy' ? 'rgba(52,211,153,0.12)' : 'rgba(248,113,113,0.12)',
                      color:      order.side === 'buy' ? 'var(--profit)' : 'var(--loss)',
                    }}
                  >
                    {order.side.toUpperCase()} · {order.type.toUpperCase()}
                  </span>
                  {order.status === 'partial' && (
                    <span className="px-2 py-0.5 rounded-md text-xs font-medium"
                      style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--warning)' }}>
                      PARTIAL
                    </span>
                  )}
                </div>
                <Text variant="caption" color="tertiary">{fmtDate(order.createdAt)}</Text>
              </div>
              <button
                onClick={() => cancelOrder(order.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/08"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Cancel order"
              >
                <IconX size={14} stroke={2} />
              </button>
            </div>

            <div className="flex justify-between mb-2">
              <div>
                <Text variant="micro" color="tertiary">Price</Text>
                <Text variant="smallSemi" color="primary" numeric>${order.price.toLocaleString('en-US', { maximumFractionDigits: 2 })}</Text>
              </div>
              <div className="text-right">
                <Text variant="micro" color="tertiary">Quantity</Text>
                <Text variant="smallSemi" color="primary" numeric>{order.quantity.toFixed(4)}</Text>
              </div>
              <div className="text-right">
                <Text variant="micro" color="tertiary">Total</Text>
                <Text variant="smallSemi" color="primary" numeric>${order.total.toLocaleString('en-US', { maximumFractionDigits: 2 })}</Text>
              </div>
            </div>

            {/* Fill progress */}
            {order.status === 'partial' && (
              <div>
                <div className="flex justify-between mb-1">
                  <Text variant="micro" color="tertiary">Filled</Text>
                  <Text variant="micro" color="secondary" numeric>{fillPct.toFixed(1)}%</Text>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${fillPct}%`, background: 'var(--profit)' }} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
export default OpenOrdersList;
