'use client';
import React, { useState, useMemo } from 'react';
import { Text, Spacer } from '@/components/primitives';
import { AssetSelector }    from './AssetSelector';
import { OrderTypeSelector } from './OrderTypeSelector';
import { useMarketStore, useTradeStore, usePortfolioStore } from '@/store';
import { useToast } from '@/components/ui/Toast';
import { Spinner } from '@/components/ui/Spinner';
import type { Asset } from '@/types/asset';
import type { OrderSide } from '@/types/trade';

const PCT = [25, 50, 75, 100];

export const OrderPanel: React.FC = () => {
  const { assets }                                           = useMarketStore();
  const { submitOrder, isSubmitting, orderType, marketMode } = useTradeStore();
  const { portfolio }                                        = usePortfolioStore();
  const { toast }                                            = useToast();

  const [asset,      setAsset]      = useState<Asset | null>(assets[0] ?? null);
  const [quantity,   setQuantity]   = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [stopPrice,  setStopPrice]  = useState('');
  const [leverage,   setLeverage]   = useState(1);

  // Balance from store — not hardcoded
  const balanceUsdt = portfolio.balances.find(b => b.asset === 'USDT')?.free ?? portfolio.totalValueUsdt;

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
    const base = balanceUsdt / (execPrice || asset.price.current);
    setQuantity(((base * pct) / 100).toFixed(6));
  };

  const handleSubmit = async (side: OrderSide) => {
    if (!asset || qty <= 0 || !execPrice) {
      toast('Enter a valid quantity', 'warning');
      return;
    }
    if (total > balanceUsdt && side === 'buy') {
      toast('Insufficient balance', 'error');
      return;
    }
    try {
      await submitOrder({
        assetId: asset.id, symbol: asset.symbol,
        side, type: orderType,
        price: execPrice, quantity: qty, total,
      });
      toast(`${orderType} ${side} — ${qty.toFixed(4)} ${asset.symbol}`, side === 'buy' ? 'success' : 'info');
      setQuantity('');
    } catch (err) {
      toast((err as Error).message, 'error');
    }
  };

  const canSubmit = !!asset && qty > 0 && execPrice > 0;

  return (
    <div className="flex flex-col gap-3">
      <AssetSelector label="Asset" selected={asset} onSelect={setAsset} />

      {asset && (
        <div className="flex items-center justify-between px-3 py-2 rounded-xl"
          style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }}>
          <Text variant="caption" color="tertiary">Market Price</Text>
          <Text variant="smallSemi" color="primary" numeric>
            ${asset.price.current.toLocaleString('en-US', { maximumFractionDigits:2 })}
          </Text>
        </div>
      )}

      <OrderTypeSelector />

      {orderType === 'limit' && (
        <div className="flex flex-col gap-1">
          <Text variant="micro" color="tertiary">Limit Price (USDT)</Text>
          <div className="flex items-center h-10 px-3 rounded-xl gap-2"
            style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)' }}>
            <input type="number" value={limitPrice}
              onChange={e => setLimitPrice(e.target.value)}
              placeholder={asset?.price.current.toFixed(2) ?? '0.00'}
              className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
              style={{ color:'var(--text-primary)' }}
              aria-label="Limit price"
            />
            <Text variant="micro" color="tertiary">USDT</Text>
          </div>
        </div>
      )}

      {orderType === 'stop' && (
        <div className="flex flex-col gap-1">
          <Text variant="micro" color="tertiary">Stop Price (USDT)</Text>
          <div className="flex items-center h-10 px-3 rounded-xl gap-2"
            style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)' }}>
            <input type="number" value={stopPrice}
              onChange={e => setStopPrice(e.target.value)}
              placeholder={asset?.price.current.toFixed(2) ?? '0.00'}
              className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
              style={{ color:'var(--text-primary)' }}
              aria-label="Stop price"
            />
            <Text variant="micro" color="tertiary">USDT</Text>
          </div>
        </div>
      )}

      {marketMode === 'futures' && (
        <div className="flex flex-col gap-2 p-3 rounded-xl"
          style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex justify-between">
            <Text variant="micro" color="tertiary">Leverage</Text>
            <Text variant="captionMedium" color="primary" numeric>{leverage}x</Text>
          </div>
          <input type="range" min={1} max={100} step={1} value={leverage}
            onChange={e => setLeverage(Number(e.target.value))}
            className="w-full h-1 rounded-full outline-none cursor-pointer"
            style={{ accentColor:'var(--text-primary)' }}
            aria-label="Leverage slider"
          />
          <div className="flex justify-between">
            {[1,10,25,50,100].map(l => (
              <button key={l} onClick={() => setLeverage(l)}
                className="text-xs font-medium px-2 py-0.5 rounded-md transition-all"
                style={{
                  background: leverage===l ? 'rgba(255,255,255,0.12)' : 'transparent',
                  color:      leverage===l ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
                aria-label={`Set leverage ${l}x`}
                aria-pressed={leverage===l}
              >
                {l}x
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1">
        <Text variant="micro" color="tertiary">Qty ({asset?.symbol ?? '—'})</Text>
        <div className="flex items-center h-10 px-3 rounded-xl gap-2"
          style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)' }}>
          <input type="number" value={quantity}
            onChange={e => setQuantity(e.target.value)}
            placeholder="0.00000"
            className="flex-1 bg-transparent text-sm font-semibold outline-none tabular"
            style={{ color:'var(--text-primary)' }}
            aria-label="Quantity"
          />
          <Text variant="micro" color="tertiary">{asset?.symbol ?? '—'}</Text>
        </div>
      </div>

      <div className="flex gap-1.5" role="group" aria-label="Quick percentage buttons">
        {PCT.map(p => (
          <button key={p} onClick={() => handlePct(p)}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95"
            style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.08)' }}
            aria-label={`Use ${p}% of balance`}
          >
            {p}%
          </button>
        ))}
      </div>

      {total > 0 && (
        <div className="flex justify-between px-1">
          <Text variant="caption" color="tertiary">
            Total {marketMode === 'futures' ? `(${leverage}x)` : ''}
          </Text>
          <Text variant="captionMedium" color="primary" numeric>
            ${(marketMode==='futures' ? total*leverage : total).toLocaleString('en-US', { maximumFractionDigits:2 })} USDT
          </Text>
        </div>
      )}

      {/* Available balance */}
      <div className="flex justify-between px-1">
        <Text variant="micro" color="tertiary">Available</Text>
        <Text variant="micro" color="secondary" numeric>
          ${balanceUsdt.toLocaleString('en-US', { maximumFractionDigits:2 })} USDT
        </Text>
      </div>

      <div className="flex gap-2 mt-1">
        {(['buy','sell'] as OrderSide[]).map(s => (
          <button key={s} onClick={() => handleSubmit(s)}
            disabled={!canSubmit || isSubmitting}
            className="flex-1 h-10 rounded-xl text-sm font-bold capitalize flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            style={{
              background: canSubmit ? (s==='buy' ? 'rgba(52,211,153,0.18)' : 'rgba(248,113,113,0.18)') : 'rgba(255,255,255,0.04)',
              color:      canSubmit ? (s==='buy' ? 'var(--profit)' : 'var(--loss)') : 'var(--text-muted)',
              border:     canSubmit ? `1px solid ${s==='buy' ? 'rgba(52,211,153,0.30)' : 'rgba(248,113,113,0.30)'}` : '1px solid rgba(255,255,255,0.06)',
              opacity: !canSubmit || isSubmitting ? 0.5 : 1,
            }}
            aria-label={`${s === 'buy' ? 'Buy' : 'Sell'} ${asset?.symbol ?? 'asset'}`}
          >
            {isSubmitting ? <Spinner size="xs" /> : `${s==='buy'?'Buy':'Sell'} ${asset?.symbol??''}`}
          </button>
        ))}
      </div>
    </div>
  );
};
export default OrderPanel;
