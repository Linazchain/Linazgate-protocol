'use client';
import React, { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { OrderTypeSelector, OrderType } from './OrderTypeSelector';

interface BuySellPanelProps {
  side: 'buy' | 'sell';
  baseSymbol: string;
  quoteSymbol: string;
  marketPrice: number;
  availableBalance: number;
  onSubmit: (order: { side: string; type: OrderType; price: number; amount: number }) => void;
}

const PCT_BUTTONS = [25, 50, 75, 100];

export const BuySellPanel: React.FC<BuySellPanelProps> = ({
  side, baseSymbol, quoteSymbol, marketPrice, availableBalance, onSubmit,
}) => {
  const [orderType, setOrderType] = useState<OrderType>('limit');
  const [price, setPrice] = useState(marketPrice.toString());
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const isBuy = side === 'buy';
  const execPrice = orderType === 'market' ? marketPrice : +price || 0;
  const total = execPrice * (+amount || 0);
  const maxAmount = isBuy ? availableBalance / execPrice : availableBalance;

  const setPct = (pct: number) => setAmount(((maxAmount * pct) / 100).toFixed(6));

  const handleSubmit = async () => {
    if (!amount || +amount <= 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    onSubmit({ side, type: orderType, price: execPrice, amount: +amount });
    setAmount('');
    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <OrderTypeSelector active={orderType} onChange={setOrderType} />

      {/* Available */}
      <div className="flex items-center justify-between text-xs text-charcoal-500 px-1">
        <span>Available</span>
        <span className="font-mono text-charcoal-300">
          {availableBalance.toFixed(4)} {isBuy ? quoteSymbol : baseSymbol}
        </span>
      </div>

      {/* Price input (hidden for market orders) */}
      {orderType !== 'market' && (
        <Input
          label={orderType === 'stop-limit' ? 'Stop Price' : 'Price'}
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          rightElement={<span className="text-xs text-charcoal-500 font-mono">{quoteSymbol}</span>}
        />
      )}

      {/* Amount input */}
      <Input
        label="Amount"
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="0.00"
        rightElement={<span className="text-xs text-charcoal-500 font-mono">{baseSymbol}</span>}
      />

      {/* Percentage buttons */}
      <div className="flex gap-1.5">
        {PCT_BUTTONS.map(pct => (
          <button key={pct} onClick={() => setPct(pct)}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium text-charcoal-500 bg-midnight-800 border border-midnight-700 hover:border-midnight-500 hover:text-charcoal-300 transition-all active:scale-95">
            {pct}%
          </button>
        ))}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between px-1 py-2 rounded-xl bg-midnight-800/50 border border-midnight-700/50">
        <span className="text-xs text-charcoal-500">Total</span>
        <span className="text-sm font-semibold font-mono text-charcoal-200">
          {total > 0 ? total.toFixed(2) : '—'} <span className="text-xs text-charcoal-500">{quoteSymbol}</span>
        </span>
      </div>

      {/* Submit */}
      <Button
        fullWidth size="lg" loading={loading}
        onClick={handleSubmit}
        disabled={!amount || +amount <= 0}
        className={isBuy
          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
          : 'bg-red-600 hover:bg-red-500 text-white'
        }
      >
        {isBuy ? `Buy ${baseSymbol}` : `Sell ${baseSymbol}`}
      </Button>
    </div>
  );
};
export default BuySellPanel;
