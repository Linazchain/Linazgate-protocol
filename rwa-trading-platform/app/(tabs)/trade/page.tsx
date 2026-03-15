'use client';
/**
 * Trade Screen
 *
 * Layout:
 *   - Top: MarketModeSwitcher (Spot | Futures | Swap) — compact pills
 *   - Middle: two-column grid
 *       Left:  OrderPanel / SwapPanel — compact, natural-width controls
 *       Right: OrderBook — live bids/asks with depth bars
 *   - Bottom: Recent Trades | Open Orders tabs
 *
 * Principle 8: Screen = layout only. All state in store.
 */
import React, { useState } from 'react';
import {
  MarketModeSwitcher, OrderPanel, SwapPanel,
  OrderBook, RecentTradesList, OpenOrdersList,
} from '@/components/patterns/trade';
import { Spacer, Text } from '@/components/primitives';
import { useTradeStore, useMarketStore } from '@/store';

type BottomTab = 'recent' | 'orders';

export default function TradePage() {
  const { marketMode }          = useTradeStore();
  const { assets }              = useMarketStore();
  const [bottomTab, setBottomTab] = useState<BottomTab>('recent');

  // Pass the currently selected asset to OrderBook
  // For now use the first asset — will sync with OrderPanel selection in Phase 8
  const selectedAsset = assets[0] ?? null;

  return (
    <div>
      {/* Market mode switch — compact pills */}
      <MarketModeSwitcher />
      <Spacer size="3" />

      {/* Two-column: [Order Entry] | [Order Book] */}
      <div className="flex gap-0 mx-4">
        {/* Left — order entry */}
        <div className="flex-1 min-w-0 pr-3 flex flex-col gap-3">
          {marketMode === 'swap' ? <SwapPanel /> : <OrderPanel />}
        </div>

        {/* Divider */}
        <div className="w-px self-stretch" style={{ background: 'rgba(255,255,255,0.06)' }} />

        {/* Right — order book */}
        <div
          className="flex-shrink-0 rounded-xl overflow-hidden"
          style={{
            width: 180,
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            marginLeft: 12,
          }}
        >
          <div className="px-3 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <Text variant="micro" color="tertiary">Order Book</Text>
          </div>
          <OrderBook asset={selectedAsset} />
        </div>
      </div>

      <Spacer size="5" />

      {/* Bottom tabs */}
      <div className="flex mx-4 mb-3 p-1 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.04)' }}>
        {(['recent', 'orders'] as BottomTab[]).map(t => {
          const on = bottomTab === t;
          return (
            <button key={t} onClick={() => setBottomTab(t)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: on ? 'rgba(255,255,255,0.10)' : 'transparent',
                color:      on ? 'var(--text-primary)'    : 'var(--text-muted)',
              }}>
              {t === 'recent' ? 'Recent Trades' : 'Open Orders'}
            </button>
          );
        })}
      </div>

      {bottomTab === 'recent' ? <RecentTradesList /> : <OpenOrdersList />}
      <Spacer size="4" />
    </div>
  );
}
