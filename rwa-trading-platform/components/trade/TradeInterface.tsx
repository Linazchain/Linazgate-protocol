'use client';
import React, { useState } from 'react';
import { AssetPairSelector } from './AssetPairSelector';
import { PriceChart } from '@/components/markets/PriceChart';
import { OrderBook } from './OrderBook';
import { RecentTrades } from './RecentTrades';
import { BuySellPanel } from './BuySellPanel';
import { OrderHistory } from './OrderHistory';
import { useToast } from '@/components/shared/ToastContainer';

type TradeTab = 'chart' | 'orderbook' | 'trades';
type BuySell  = 'buy' | 'sell';

const INITIAL_PAIR = { base: 'BTC', quote: 'USDT', price: 67240, change: 1.83, iconBg: '#F7931A' };

export const TradeInterface: React.FC = () => {
  const toast = useToast();
  const [pair, setPair] = useState(INITIAL_PAIR);
  const [tab, setTab] = useState<TradeTab>('chart');
  const [buySell, setBuySell] = useState<BuySell>('buy');

  const handleOrder = (order: { side: string; type: string; price: number; amount: number }) => {
    toast.success(
      `${order.side.toUpperCase()} Order Placed`,
      `${order.amount} ${pair.base} @ $${order.price.toLocaleString()}`
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Pair selector */}
      <AssetPairSelector selected={pair} onSelect={setPair} />

      {/* Data tabs */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-midnight-700">
        {(['chart', 'orderbook', 'trades'] as TradeTab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === t ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
            {t === 'orderbook' ? 'Order Book' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Data panel */}
      <div className="border-b border-midnight-700">
        {tab === 'chart'     && <div className="py-3"><PriceChart symbol={pair.base} currentPrice={pair.price} change24h={pair.change} /></div>}
        {tab === 'orderbook' && <div className="h-80"><OrderBook basePrice={pair.price} /></div>}
        {tab === 'trades'    && <div className="h-80"><RecentTrades basePrice={pair.price} /></div>}
      </div>

      {/* Buy / Sell toggle */}
      <div className="flex gap-1 p-4 pb-2">
        {(['buy', 'sell'] as BuySell[]).map(s => (
          <button key={s} onClick={() => setBuySell(s)}
            className={[
              'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              buySell === s && s === 'buy'  ? 'bg-emerald-600 text-white' :
              buySell === s && s === 'sell' ? 'bg-red-600 text-white' :
              'bg-midnight-800 text-charcoal-500 border border-midnight-700',
            ].join(' ')}>
            {s.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Buy/Sell panel */}
      <BuySellPanel
        side={buySell}
        baseSymbol={pair.base}
        quoteSymbol={pair.quote}
        marketPrice={pair.price}
        availableBalance={buySell === 'buy' ? 12_480.50 : 0.186}
        onSubmit={handleOrder}
      />

      {/* Order history */}
      <div className="mt-2 border-t border-midnight-700">
        <OrderHistory />
      </div>
    </div>
  );
};
export default TradeInterface;
