'use client';
import React, { useState } from 'react';
import { Badge } from '@/components/shared/Badge';
import { EmptyState } from '@/components/shared/EmptyState';
import { ClipboardList } from 'lucide-react';

type HistTab = 'open' | 'history';

interface Order {
  id: string; pair: string; side: 'buy' | 'sell'; type: string;
  price: number; amount: number; filled: number; status: 'open' | 'filled' | 'cancelled';
  time: string;
}

const MOCK_ORDERS: Order[] = [
  { id: '1', pair: 'BTC/USDT', side: 'buy',  type: 'Limit', price: 66000, amount: 0.05, filled: 0,    status: 'open',      time: '14:22:10' },
  { id: '2', pair: 'ETH/USDT', side: 'sell', type: 'Market',price: 3520,  amount: 1.2,  filled: 1.2,  status: 'filled',    time: '13:55:04' },
  { id: '3', pair: 'BNB/USDT', side: 'buy',  type: 'Limit', price: 405,   amount: 2,    filled: 0,    status: 'cancelled', time: '12:10:33' },
];

export const OrderHistory: React.FC = () => {
  const [tab, setTab] = useState<HistTab>('open');
  const visible = tab === 'open'
    ? MOCK_ORDERS.filter(o => o.status === 'open')
    : MOCK_ORDERS.filter(o => o.status !== 'open');

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-1 px-4 py-2 border-b border-midnight-700">
        {(['open', 'history'] as HistTab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === t ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
            {t === 'open' ? 'Open Orders' : 'History'}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={<ClipboardList className="w-6 h-6" />} title="No orders" description="Your orders will appear here" className="py-8" />
      ) : (
        <div className="divide-y divide-midnight-800">
          {visible.map(order => (
            <div key={order.id} className="px-4 py-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${order.side === 'buy' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {order.side.toUpperCase()}
                  </span>
                  <span className="text-xs text-charcoal-300 font-semibold">{order.pair}</span>
                  <Badge variant="default" size="sm">{order.type}</Badge>
                </div>
                <Badge variant={order.status === 'open' ? 'info' : order.status === 'filled' ? 'success' : 'default'} size="sm">
                  {order.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-charcoal-500 font-mono">
                <span>${order.price.toLocaleString()}</span>
                <span>{order.amount} ({((order.filled / order.amount) * 100).toFixed(0)}% filled)</span>
                <span>{order.time}</span>
              </div>
              {order.status === 'open' && (
                <button className="mt-2 text-xs text-red-400 hover:text-red-300 transition-colors">Cancel order</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default OrderHistory;
