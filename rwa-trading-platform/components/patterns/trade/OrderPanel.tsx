'use client';
import React, { useState, useMemo } from 'react';
import { Text, Spacer } from '@/components/primitives';
import { AssetSelector }    from './AssetSelector';
import { OrderTypeSelector } from './OrderTypeSelector';
import { useMarketStore, useTradeStore } from '@/store';
import { useToast } from '@/components/ui/Toast';
import { Spinner } from '@/components/ui/Spinner';
import type { Asset } from '@/types/asset';
import type { OrderSide } from '@/types/trade';

const BALANCE_USDT = 24847.32;
const PCT = [25, 50, 75, 100];

export const OrderPanel: React.FC = () => {
  const { assets }                                          = useMarketStore();
  const { submitOrder, isSubmitting, orderType, marketMode } = useTradeStore();
  const { toast }                                           = useToast();

  const [asset,      setAsset]      = useState<Asset | null>(assets[0] ?? null);
  const [quantity,   setQuantity]   = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [stopPrice,  setStopPrice]  = useState('');
  const [leverage,   setLeverage]   = useState(1);

  const execPrice = useMemo(() => {
    if (orderType === 'market') return asset?.price.current ?? 0;
    if (orderType === 'limit')  return parseFloat(limitPrice) || 0;
    if (orderType === 'stop')   return parseFloat(stopPrice)  || 0;
    return 0;
  }, [orderType, asset, limitPrice, stopPrice]);

  const qty   = parseFloat(quantity) || 0;
  const total = qty * execPrice;

  const handlePct = (pct: number) => {
    if (!asset) return;
    const base = BALANCE_USDT / (execPrice || asset.price.current);
    setQuantity(((base * pct) / 100).toFixed(6));
  };

  const handleSubmit = async (side: OrderSide) => {
    if (!asset || qty <= 0 || !execPrice) return;
    await submitOrder({
      assetId: asset.id, symbol: asset.symbol,
      side, type: orderType,
      price: execPrice, quantity: qty, total,
    });
    toast(
      `${orderType} ${side} — ${qty.toFixed(4)} ${asset.symbol}`,
      side === 'buy' ? 'success' : 'info'
    );
    setQuantity('');
  };

  const canSubmit = !!asset && qty > 0 && execPrice > 0;

  return (
    <div className="flex flex-col gap-3">
      <AssetSelector label="Asset" selected={asset} onSelect={setAsset} />

      {asset && (
        <div className="flex items-center justify-between px-3 py-2 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Text variant="caption" color="tertiary">Market Price</Text>
          <Text variant="smallSemi" color="primary" numeric>
            ${asset.price.current.toLocaleString('en-US', { maximumFractionDigits: 2 })}
          </Text>
        </div>
      )}

      {/* Order type pills — natural width */}
      <OrderTypeSelector />

      {/* Limit price */}
      {orderType === 'limit' && (
        <div className="flex flex-col gap-1">
          <Text variant="micro" color="tertiary">Limit Price</Text>
          <div className="flex items-center h-10 px-3 rounded-xl gap-2"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}>
            <input type="number" value={limitPrice} onChange={e => setLimitPrice(e.target.value)}
              placeholder={asset?.price.current.toFixed(2) ?? '0.00'}
              className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
              style={{ color: 'var(--text-primary)' }} />
            <Text variant="micro" color="tertiary">USDT</Text>
          </div>
        </div>
      )}

      {/* Stop price */}
      {orderType === 'stop' && (
        <div className="flex flex-col gap-1">
          <Text variant="micro" color="tertiary">Stop Price</Text>
          <div className="flex items-center h-10 px-3 rounded-xl gap-2"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}>
            <input type="number" value={stopPrice} onChange={e => setStopPrice(e.target.value)}
              placeholder={asset?.price.current.toFixed(2) ?? '0.00'}
              className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
              style={{ color: 'var(--text-primary)' }} />
            <Text variant="micro" color="tertiary">USDT</Text>
          </div>
        </div>
      )}

      {/* Leverage — futures */}
      {marketMode === 'futures' && (
        <div className="flex flex-col gap-2 p-3 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex justify-between">
            <Text variant="micro" color="tertiary">Leverage</Text>
            <Text variant="captionMedium" color="primary" numeric>{leverage}x</Text>
          </div>
          <input type="range" min={1} max={100} step={1} value={leverage}
            onChange={e => setLeverage(Number(e.target.value))}
            className="w-full h-1 rounded-full outline-none cursor-pointer"
            style={{ accentColor: 'var(--text-primary)' }} />
          <div className="flex justify-between">
            {[1, 10, 25, 50, 100].map(l => (
              <button key={l} onClick={() => setLeverage(l)}
                className="text-xs font-medium px-2 py-0.5 rounded-md transition-all"
                style={{
                  background: leverage === l ? 'rgba(255,255,255,0.12)' : 'transparent',
                  color: leverage === l ? 'var(--text-primary)' : 'var(--text-muted)',
                }}>
                {l}x
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div className="flex flex-col gap-1">
        <Text variant="micro" color="tertiary">Qty ({asset?.symbol ?? '—'})</Text>
        <div className="flex items-center h-10 px-3 rounded-xl gap-2"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}>
          <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)}
            placeholder="0.00000"
            className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
            style={{ color: 'var(--text-primary)' }} />
          <Text variant="micro" color="tertiary">{asset?.symbol ?? '—'}</Text>
        </div>
      </div>

      {/* % shortcuts — natural width */}
      <div className="flex gap-1.5">
        {PCT.map(p => (
          <button key={p} onClick={() => handlePct(p)}
            className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all active:scale-95"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.08)' }}>
            {p}%
          </button>
        ))}
      </div>

      {total > 0 && (
        <div className="flex justify-between">
          <Text variant="caption" color="tertiary">Total</Text>
          <Text variant="captionMedium" color="primary" numeric>
            ${(marketMode === 'futures' ? total * leverage : total)
              .toLocaleString('en-US', { maximumFractionDigits: 2 })} USDT
          </Text>
        </div>
      )}

      {/* Buy / Sell — natural width side by side */}
      <div className="flex gap-2">
        {(['buy', 'sell'] as OrderSide[]).map(s => (
          <button key={s} onClick={() => handleSubmit(s)}
            disabled={!canSubmit || isSubmitting}
            className="flex-1 h-10 rounded-xl text-sm font-bold capitalize flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            style={{
              background: canSubmit
                ? s === 'buy' ? 'rgba(52,211,153,0.18)' : 'rgba(248,113,113,0.18)'
                : 'rgba(255,255,255,0.04)',
              color: canSubmit
                ? s === 'buy' ? 'var(--profit)' : 'var(--loss)'
                : 'var(--text-muted)',
              border: canSubmit
                ? `1px solid ${s === 'buy' ? 'rgba(52,211,153,0.30)' : 'rgba(248,113,113,0.30)'}`
                : '1px solid rgba(255,255,255,0.06)',
              opacity: !canSubmit || isSubmitting ? 0.5 : 1,
            }}>
            {isSubmitting ? <Spinner size="xs" /> : null}
            {s === 'buy' ? 'Buy' : 'Sell'} {asset?.symbol ?? ''}
          </button>
        ))}
      </div>
    </div>
  );
};
export default OrderPanel;
