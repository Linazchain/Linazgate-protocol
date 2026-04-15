import type { Transaction, WalletPosition } from '@/types/wallet';
const B=1736942400000, D=86400000, H=3600000;
export const MOCK_TRANSACTIONS: Transaction[] = [
  {id:'tx-001',type:'deposit', status:'completed',assetId:'usdt',    symbol:'USDT', amount:5000, valueUsdt:5000, fee:0,    timestamp:B-D*1},
  {id:'tx-002',type:'trade',   status:'completed',assetId:'bitcoin', symbol:'BTC',  amount:0.05, valueUsdt:3250, fee:3.25, timestamp:B-D*2,  note:'Buy BTC'},
  {id:'tx-003',type:'trade',   status:'completed',assetId:'gold',    symbol:'XAU',  amount:2,    valueUsdt:4560, fee:4.56, timestamp:B-D*3,  note:'Buy XAU'},
  {id:'tx-004',type:'deposit', status:'completed',assetId:'usdt',    symbol:'USDT', amount:10000,valueUsdt:10000,fee:0,    timestamp:B-D*5},
  {id:'tx-005',type:'swap',    status:'completed',assetId:'ethereum',symbol:'ETH',  amount:0.5,  valueUsdt:1770, fee:2.10, timestamp:B-D*6,  note:'Swap ETH→BTC'},
  {id:'tx-006',type:'withdraw',status:'completed',assetId:'usdt',    symbol:'USDT', amount:2000, valueUsdt:2000, fee:1,    timestamp:B-D*8},
  {id:'tx-007',type:'trade',   status:'completed',assetId:'dubai-re',symbol:'DXB1', amount:5,    valueUsdt:7100, fee:7.10, timestamp:B-D*10, note:'Buy DXB1'},
  {id:'tx-008',type:'deposit', status:'pending',  assetId:'usdt',    symbol:'USDT', amount:3000, valueUsdt:3000, fee:0,    timestamp:B-H},
  {id:'tx-009',type:'trade',   status:'failed',   assetId:'tbill',   symbol:'TBILL',amount:10,   valueUsdt:987,  fee:0,    timestamp:B-D*14, note:'Buy TBILL'},
];
export const MOCK_POSITIONS: WalletPosition[] = [
  {assetId:'bitcoin', symbol:'BTC', name:'Bitcoin',          quantity:0.05,avgCost:65000,currentPrice:67842.50,value:3392.13,pnl:142.13,pnlPct:4.37,allocation:38.2,color:'#f7931a'},
  {assetId:'gold',    symbol:'XAU', name:'Gold',             quantity:2,   avgCost:2280, currentPrice:2318.40, value:4636.80,pnl:76.80, pnlPct:1.68,allocation:52.3,color:'#fbbf24'},
  {assetId:'dubai-re',symbol:'DXB1',name:'Dubai Real Estate',quantity:5,   avgCost:1420, currentPrice:1420,    value:7100,   pnl:0,     pnlPct:0,   allocation:9.5, color:'#34d399'},
];
