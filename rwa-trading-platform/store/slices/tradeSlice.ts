
import { create } from 'zustand';
import { MOCK_OPEN_ORDERS, MOCK_RECENT_TRADES } from '@/lib/mock-data/trades';
import type { Order, Trade, OrderSide, OrderType, MarketMode } from '@/types/trade';

interface TradeState {
  marketMode:   MarketMode;
  orderType:    OrderType;
  openOrders:   Order[];
  recentTrades: Trade[];
  isSubmitting: boolean;
  setMarketMode: (m: MarketMode) => void;
  setOrderType:  (t: OrderType) => void;
  submitOrder:   (params: { assetId: string; symbol: string; side: OrderSide; type: OrderType; price: number; quantity: number; total: number }) => Promise<void>;
  cancelOrder:   (id: string) => void;
  refreshTrades: (symbol?: string) => Promise<void>;
}

export const useTradeStore = create<TradeState>((set, get) => ({
  marketMode:   'spot',
  orderType:    'market',
  openOrders:   MOCK_OPEN_ORDERS,
  recentTrades: MOCK_RECENT_TRADES,
  isSubmitting: false,

  setMarketMode: (marketMode) => set({ marketMode }),
  setOrderType:  (orderType)  => set({ orderType }),
  cancelOrder:   (id) => set(s => ({ openOrders: s.openOrders.filter(o => o.id !== id) })),

  submitOrder: async (params) => {
    set({ isSubmitting: true });
    await new Promise(r => setTimeout(r, 600));
    set(s => ({
      isSubmitting: false,
      openOrders: [{
        id:        `ord-${Date.now()}`,
        assetId:   params.assetId,
        symbol:    params.symbol,
        side:      params.side,
        type:      params.type,
        status:    'open',
        price:     params.price,
        quantity:  params.quantity,
        filled:    0,
        total:     params.total,
        timestamp: Date.now(),
        createdAt: Date.now(),
        updatedAt: Date.now(),
      }, ...s.openOrders],
    }));
  },

  refreshTrades: async (symbol?: string) => {
    try {
      const url = symbol
        ? `/api/market/trades?symbol=${symbol}&limit=20`
        : `/api/market/trades?symbol=BTC&limit=20`;
      const res  = await fetch(url);
      const { data } = await res.json();
      if (data?.length) set({ recentTrades: data });
    } catch {}
  },
}));
