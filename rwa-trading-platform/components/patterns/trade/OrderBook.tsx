'use client';
/**
 * OrderBook — bids and asks generated from current asset price.
 * Compact display with depth bars, sits beside the order entry.
 */
import React, { useMemo } from 'react';
import { Text } from '@/components/primitives';
import type { Asset } from '@/types/asset';

interface OrderBookProps { asset: Asset | null; }

interface BookRow { price: number; qty: number; total: number; depth: number; }

function generateSide(
  basePrice: number, count: number, direction: 'ask' | 'bid'
): BookRow[] {
  const rows: BookRow[] = [];
  let cumTotal = 0;
  for (let i = 0; i < count; i++) {
    const spread = direction === 'ask'
      ? basePrice * (1 + (i + 1) * 0.0003 + Math.random() * 0.0002)
      : basePrice * (1 - (i + 1) * 0.0003 - Math.random() * 0.0002);
    const qty = parseFloat((Math.random() * 2 + 0.01).toFixed(4));
    cumTotal += spread * qty;
    rows.push({ price: spread, qty, total: cumTotal, depth: 0 });
  }
  const maxTotal = rows[rows.length - 1].total;
  return rows.map(r => ({ ...r, depth: (r.total / maxTotal) * 100 }));
}

const fmtP = (p: number) =>
  p >= 1000 ? p.toLocaleString('en-US', { maximumFractionDigits: 2 })
            : p.toFixed(p < 1 ? 5 : 3);

export const OrderBook: React.FC<OrderBookProps> = ({ asset }) => {
  const { asks, bids, spread } = useMemo(() => {
    if (!asset) return { asks: [], bids: [], spread: 0 };
    const asks = generateSide(asset.price.current, 8, 'ask');
    const bids = generateSide(asset.price.current, 8, 'bid');
    const spread = asks[0].price - bids[0].price;
    return { asks, bids, spread };
  }, [asset?.id, asset?.price.current]);

  if (!asset) return null;

  return (
    <div className="flex flex-col" style={{ fontSize: 11 }}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span style={{ color: 'var(--text-muted)', flex: 1 }}>Price</span>
        <span style={{ color: 'var(--text-muted)', textAlign: 'right', flex: 1 }}>Qty</span>
        <span style={{ color: 'var(--text-muted)', textAlign: 'right', flex: 1 }}>Total</span>
      </div>

      {/* Asks — reversed so lowest ask is closest to mid */}
      {[...asks].reverse().map((row, i) => (
        <div key={`a-${i}`} className="relative flex items-center justify-between px-3 py-1 overflow-hidden">
          <div className="absolute inset-y-0 right-0 opacity-20 rounded-l"
            style={{ width: `${row.depth}%`, background: 'var(--loss)' }} />
          <span className="relative tabular" style={{ color: 'var(--loss)', flex: 1 }}>{fmtP(row.price)}</span>
          <span className="relative tabular" style={{ color: 'var(--text-secondary)', textAlign: 'right', flex: 1 }}>{row.qty.toFixed(4)}</span>
          <span className="relative tabular" style={{ color: 'var(--text-muted)', textAlign: 'right', flex: 1 }}>{(row.total/1000).toFixed(1)}K</span>
        </div>
      ))}

      {/* Mid price + spread */}
      <div className="flex items-center justify-between px-3 py-2 my-0.5"
        style={{ background: 'rgba(255,255,255,0.04)', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span className="font-bold tabular" style={{ color: 'var(--text-primary)', fontSize: 13 }}>
          ${fmtP(asset.price.current)}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>
          Spread: {((spread / asset.price.current) * 100).toFixed(3)}%
        </span>
      </div>

      {/* Bids */}
      {bids.map((row, i) => (
        <div key={`b-${i}`} className="relative flex items-center justify-between px-3 py-1 overflow-hidden">
          <div className="absolute inset-y-0 right-0 opacity-20 rounded-l"
            style={{ width: `${row.depth}%`, background: 'var(--profit)' }} />
          <span className="relative tabular" style={{ color: 'var(--profit)', flex: 1 }}>{fmtP(row.price)}</span>
          <span className="relative tabular" style={{ color: 'var(--text-secondary)', textAlign: 'right', flex: 1 }}>{row.qty.toFixed(4)}</span>
          <span className="relative tabular" style={{ color: 'var(--text-muted)', textAlign: 'right', flex: 1 }}>{(row.total/1000).toFixed(1)}K</span>
        </div>
      ))}
    </div>
  );
};
export default OrderBook;
