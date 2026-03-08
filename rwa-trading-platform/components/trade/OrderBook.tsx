'use client';
import tokens from '@/design-system/tailwind-tokens';
import React, { useState } from 'react';

interface OrderBookProps { basePrice: number; }

function genOrders(base: number, count: number, up: boolean) {
  return Array.from({ length: count }, (_, i) => {
    const offset = (i + 1) * (base * 0.0003);
    const price = up ? base + offset : base - offset;
    const size = +(Math.random() * 2 + 0.05).toFixed(4);
    return { price: +price.toFixed(2), size, total: +(price * size).toFixed(2) };
  });
}

export const OrderBook: React.FC<OrderBookProps> = ({ basePrice }) => {
  const [view, setView] = useState<'both' | 'bids' | 'asks'>('both');
  const asks = genOrders(basePrice, 8, true).reverse();
  const bids = genOrders(basePrice, 8, false);
  const maxTotal = Math.max(...[...asks, ...bids].map(o => o.total));

  const Row = ({ order, side }: { order: typeof asks[0]; side: 'ask' | 'bid' }) => (
    <div className="relative flex items-center justify-between px-3 py-0.5 text-xs font-mono">
      <div className="absolute inset-0 rounded" style={{
        background: side === 'ask' ? tokens.rgba.ask : tokens.rgba.bid,
        width: `${(order.total / maxTotal) * 100}%`,
        right: 0, left: 'auto',
      }} />
      <span className={side === 'ask' ? 'text-red-400 z-10' : 'text-emerald-400 z-10'}>{order.price.toLocaleString()}</span>
      <span className="text-charcoal-400 z-10">{order.size}</span>
      <span className="text-charcoal-500 z-10">{order.total.toLocaleString()}</span>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-midnight-700">
        <span className="text-xs font-semibold text-charcoal-300">Order Book</span>
        <div className="flex gap-1">
          {(['both', 'bids', 'asks'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${view === v ? 'bg-midnight-600 text-charcoal-100' : 'text-charcoal-600 hover:text-charcoal-400'}`}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Column labels */}
      <div className="flex items-center justify-between px-3 py-1 text-[10px] text-charcoal-600 uppercase tracking-wider">
        <span>Price (USDT)</span><span>Size</span><span>Total</span>
      </div>

      {/* Asks */}
      {view !== 'bids' && (
        <div className="flex flex-col gap-0.5 pb-1">
          {asks.map((o, i) => <Row key={i} order={o} side="ask" />)}
        </div>
      )}

      {/* Spread */}
      <div className="flex items-center justify-center gap-2 py-1.5 border-y border-midnight-700 bg-midnight-800/40">
        <span className="text-sm font-bold font-mono text-charcoal-100">${basePrice.toLocaleString()}</span>
        <span className="text-[10px] text-charcoal-600">Spread {(basePrice * 0.0003).toFixed(2)}</span>
      </div>

      {/* Bids */}
      {view !== 'asks' && (
        <div className="flex flex-col gap-0.5 pt-1">
          {bids.map((o, i) => <Row key={i} order={o} side="bid" />)}
        </div>
      )}
    </div>
  );
};
export default OrderBook;
