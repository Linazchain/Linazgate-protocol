'use client';
import React, { useState, useMemo } from 'react';
import { IconArrowsUpDown } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { AssetSelector } from './AssetSelector';
import { useMarketStore, useTradeStore } from '@/store';
import { useToast } from '@/components/ui/Toast';
import type { Asset } from '@/types/asset';

export const SwapPanel: React.FC = () => {
  const { assets }                         = useMarketStore();
  const { submitOrder, isSubmitting }      = useTradeStore();
  const { toast }                          = useToast();

  const [fromAsset, setFromAsset] = useState<Asset | null>(assets[0] ?? null);
  const [toAsset,   setToAsset]   = useState<Asset | null>(assets[1] ?? null);
  const [amount,    setAmount]    = useState('');

  const rate = useMemo(() =>
    fromAsset && toAsset ? fromAsset.price.current / toAsset.price.current : 0,
  [fromAsset, toAsset]);

  const toAmount = useMemo(() =>
    amount && rate ? (parseFloat(amount) * rate).toFixed(6) : '',
  [amount, rate]);

  const handleFlip = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setAmount(toAmount);
  };

  const handleSwap = async () => {
    if (!fromAsset || !toAsset || !parseFloat(amount)) return;
    await submitOrder({
      assetId: fromAsset.id, symbol: fromAsset.symbol,
      side: 'sell', type: 'market',
      price: fromAsset.price.current,
      quantity: parseFloat(amount),
      total: parseFloat(amount) * fromAsset.price.current,
    });
    toast(`Swapped ${amount} ${fromAsset.symbol} → ${toAmount} ${toAsset.symbol}`, 'success');
    setAmount('');
  };

  const isValid = !!fromAsset && !!toAsset && parseFloat(amount) > 0 && fromAsset.id !== toAsset.id;

  return (
    <div className="flex flex-col gap-3 px-4">
      <AssetSelector label="From" selected={fromAsset} onSelect={setFromAsset} exclude={toAsset?.id} />

      <div className="flex items-center h-11 px-4 rounded-xl gap-3"
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}>
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
          placeholder="0.00"
          className="flex-1 bg-transparent text-lg font-semibold outline-none tabular"
          style={{ color: 'var(--text-primary)' }} />
        <Text variant="smallSemi" color="tertiary">{fromAsset?.symbol ?? '—'}</Text>
      </div>

      <div className="flex justify-center">
        <button onClick={handleFlip}
          className="w-10 h-10 rounded-2xl flex items-center justify-center transition-all active:scale-90"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: 'var(--text-primary)' }}>
          <IconArrowsUpDown size={18} stroke={1.75} />
        </button>
      </div>

      <AssetSelector label="To" selected={toAsset} onSelect={setToAsset} exclude={fromAsset?.id} />

      <div className="flex items-center h-11 px-4 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <Text variant="smallSemi" color={toAmount ? 'primary' : 'tertiary'} numeric className="flex-1">
          {toAmount || '0.000000'}
        </Text>
        <Text variant="smallSemi" color="tertiary">{toAsset?.symbol ?? '—'}</Text>
      </div>

      {fromAsset && toAsset && rate > 0 && (
        <Text variant="caption" color="tertiary" align="center">
          1 {fromAsset.symbol} ≈ {rate.toFixed(6)} {toAsset.symbol}
        </Text>
      )}

      <Spacer size="1" />

      <button onClick={handleSwap} disabled={!isValid || isSubmitting}
        className="w-full h-12 rounded-xl text-sm font-bold transition-all active:scale-[0.98]"
        style={{
          background: isValid ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
          color:      isValid ? 'var(--text-primary)'    : 'var(--text-muted)',
          border:     `1px solid ${isValid ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.06)'}`,
          opacity:    isSubmitting ? 0.7 : 1,
          cursor:     !isValid || isSubmitting ? 'not-allowed' : 'pointer',
        }}>
        {isSubmitting ? 'Swapping…' : isValid ? `Swap ${fromAsset?.symbol} → ${toAsset?.symbol}` : 'Select assets and amount'}
      </button>
    </div>
  );
};
export default SwapPanel;
