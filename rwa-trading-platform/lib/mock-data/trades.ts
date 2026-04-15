import type { Order, Trade } from '@/types/trade';
const B=1736942400000, M=60000;
export const MOCK_OPEN_ORDERS: Order[] = [
  {id:'ord-001',assetId:'bitcoin', symbol:'BTC',side:'buy', type:'limit',status:'open',price:65000,quantity:0.1, filled:0,total:6500, timestamp:B-M*30,createdAt:B-M*30,updatedAt:B-M*30},
  {id:'ord-002',assetId:'gold',    symbol:'XAU',side:'sell',type:'limit',status:'open',price:2400, quantity:1,   filled:0,total:2400, timestamp:B-M*15,createdAt:B-M*15,updatedAt:B-M*15},
  {id:'ord-003',assetId:'ethereum',symbol:'ETH',side:'buy', type:'stop', status:'open',price:3200, quantity:0.5, filled:0,total:1600, timestamp:B-M*5, createdAt:B-M*5, updatedAt:B-M*5 },
];
export const MOCK_RECENT_TRADES: Trade[] = [
  {id:'trd-001',assetId:'bitcoin', symbol:'BTC/USDT',side:'buy', price:67842.50,quantity:0.012,total:814.11,  timestamp:B-M*2 },
  {id:'trd-002',assetId:'ethereum',symbol:'ETH/USDT',side:'sell',price:3541.20, quantity:0.5,  total:1770.60, timestamp:B-M*5 },
  {id:'trd-003',assetId:'gold',    symbol:'XAU/USDT',side:'buy', price:2318.40, quantity:1,    total:2318.40, timestamp:B-M*8 },
  {id:'trd-004',assetId:'bitcoin', symbol:'BTC/USDT',side:'sell',price:67210,   quantity:0.008,total:537.68,  timestamp:B-M*15},
  {id:'trd-005',assetId:'ethereum',symbol:'ETH/USDT',side:'buy', price:3560,    quantity:0.25, total:890,     timestamp:B-M*22},
];
