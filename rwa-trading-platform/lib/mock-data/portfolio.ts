import type { Portfolio } from '@/types/portfolio';
export const MOCK_PORTFOLIO: Portfolio = {
  totalValueUsdt:24847.32, pnl24h:312.44, pnl24hPct:1.27, pnl7d:1840.20, pnl30d:4210.88,
  balances:[
    {asset:'USDT',free:9718.39,locked:0,total:9718.39,usd:9718.39},
    {asset:'BTC', free:0.05,   locked:0,total:0.05,   usd:3392.13},
    {asset:'XAU', free:2,      locked:0,total:2,      usd:4636.80},
    {asset:'DXB1',free:5,      locked:0,total:5,      usd:7100},
  ],
  positions:[
    {assetId:'bitcoin', symbol:'BTC', name:'Bitcoin',          quantity:0.05,avgCost:65000,currentPrice:67842.50,value:3392.13,pnl:142.13,pnlPct:4.37,allocation:38.2,color:'#f7931a'},
    {assetId:'gold',    symbol:'XAU', name:'Gold',             quantity:2,   avgCost:2280, currentPrice:2318.40, value:4636.80,pnl:76.80, pnlPct:1.68,allocation:52.3,color:'#fbbf24'},
    {assetId:'dubai-re',symbol:'DXB1',name:'Dubai Real Estate',quantity:5,   avgCost:1420, currentPrice:1420,    value:7100,   pnl:0,     pnlPct:0,   allocation:9.5, color:'#34d399'},
  ],
};
