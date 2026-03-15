import type { Order, Trade } from '@/types/trade';

export const MOCK_OPEN_ORDERS: Order[] = [
  {
    id: 'ord-001', assetId: 'bitcoin', symbol: 'BTC',
    side: 'buy',  type: 'limit',  status: 'open',
    price: 65000, quantity: 0.05, filled: 0,
    total: 3250, createdAt: Date.now() - 3600000, updatedAt: Date.now() - 3600000,
  },
  {
    id: 'ord-002', assetId: 'ethereum', symbol: 'ETH',
    side: 'sell', type: 'limit',  status: 'partial',
    price: 3600, quantity: 1.5, filled: 0.5,
    total: 5400, createdAt: Date.now() - 7200000, updatedAt: Date.now() - 1800000,
  },
  {
    id: 'ord-003', assetId: 'gold', symbol: 'XAU',
    side: 'buy',  type: 'limit',  status: 'open',
    price: 2280, quantity: 2, filled: 0,
    total: 4560, createdAt: Date.now() - 86400000, updatedAt: Date.now() - 86400000,
  },
];

export const MOCK_RECENT_TRADES: Trade[] = [
  { id: 't-001', assetId: 'bitcoin',  symbol: 'BTC', side: 'buy',  price: 67842.50, quantity: 0.012, total: 814.11,  timestamp: Date.now() - 120000  },
  { id: 't-002', assetId: 'ethereum', symbol: 'ETH', side: 'sell', price: 3541.20,  quantity: 0.5,   total: 1770.60, timestamp: Date.now() - 300000  },
  { id: 't-003', assetId: 'gold',     symbol: 'XAU', side: 'buy',  price: 2318.40,  quantity: 1,     total: 2318.40, timestamp: Date.now() - 900000  },
  { id: 't-004', assetId: 'bitcoin',  symbol: 'BTC', side: 'buy',  price: 67210.00, quantity: 0.008, total: 537.68,  timestamp: Date.now() - 1800000 },
  { id: 't-005', assetId: 'ethereum', symbol: 'ETH', side: 'sell', price: 3560.00,  quantity: 0.25,  total: 890.00,  timestamp: Date.now() - 3600000 },
];
