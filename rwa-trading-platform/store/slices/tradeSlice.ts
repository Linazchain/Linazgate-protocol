import { create } from 'zustand';
import type { Order, Trade, OrderSide, OrderType } from '@/types/trade';
import { MOCK_OPEN_ORDERS, MOCK_RECENT_TRADES } from '@/lib/mock-data/trades';

export type MarketMode = 'spot' | 'futures' | 'swap';

interface TradeState {
  marketMode:   MarketMode;
  orderType:    OrderType;
  openOrders:   Order[];
  recentTrades: Trade[];
  isSubmitting: boolean;

  setMarketMode: (m: MarketMode) => void;
  setOrderType:  (t: OrderType)  => void;
  cancelOrder:   (id: string)    => void;
  submitOrder:   (order: Omit<Order, 'id'|'createdAt'|'updatedAt'|'filled'|'status'>) => Promise<void>;
}

export const useTradeStore = create<TradeState>((set, get) => ({
  marketMode:   'spot',
  orderType:    'market',
  openOrders:   MOCK_OPEN_ORDERS,
  recentTrades: MOCK_RECENT_TRADES,
  isSubmitting: false,

  setMarketMode: (marketMode) => set({ marketMode }),
  setOrderType:  (orderType)  => set({ orderType }),

  cancelOrder: (id) =>
    set(s => ({
      openOrders: s.openOrders
        .map(o => o.id === id ? { ...o, status: 'cancelled' as const } : o)
        .filter(o => o.status !== 'cancelled'),
    })),

  submitOrder: async (order) => {
    set({ isSubmitting: true });
    await new Promise(r => setTimeout(r, 600));
    const filled  = order.type === 'market' ? order.quantity : 0;
    const status  = order.type === 'market' ? 'filled' as const : 'open' as const;
    const newOrder: Order = {
      ...order, id: `ord-${Date.now()}`,
      filled, status, createdAt: Date.now(), updatedAt: Date.now(),
    };
    if (order.type === 'market') {
      const trade: Trade = {
        id: `t-${Date.now()}`, assetId: order.assetId,
        symbol: order.symbol, side: order.side,
        price: order.price, quantity: order.quantity,
        total: order.total, timestamp: Date.now(),
      };
      set(s => ({ recentTrades: [trade, ...s.recentTrades.slice(0, 9)] }));
    } else {
      set(s => ({ openOrders: [newOrder, ...s.openOrders] }));
    }
    set({ isSubmitting: false });
  },
}));
