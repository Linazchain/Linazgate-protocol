/**
 * Mock discover data.
 * In Phase 8 this is replaced by:
 *   - lib/api/news.ts      → aggregates CoinDesk, The Block, RWA.xyz
 *   - lib/api/coingecko.ts → trending, prices
 *   - lib/api/binance.ts   → yield, staking
 * All adapters map to types/discover.ts — components never change.
 */

import type {
  NewsPost, FeaturedListing, YieldOpportunity,
  CategoryCard, TrendingAsset,
} from '@/types/discover';

export const MOCK_NEWS: NewsPost[] = [
  {
    id:'n-001', source:'RWA.xyz', category:'real_estate',
    headline:'Dubai tokenized real estate market hits $2.5B TVL milestone',
    timestamp: Date.now()-3600000*2, url:'#', isBreaking:true,
  },
  {
    id:'n-002', source:'CoinDesk', category:'commodity',
    headline:'Gold-backed token trading volume surges 180% as inflation fears mount',
    timestamp: Date.now()-3600000*5, url:'#',
  },
  {
    id:'n-003', source:'Bloomberg', category:'bond',
    headline:'BlackRock expands tokenized Treasury fund to $10B AUM',
    timestamp: Date.now()-3600000*8, url:'#',
  },
  {
    id:'n-004', source:'The Block', category:'real_estate',
    headline:'London prime property tokenization platform raises $45M Series B',
    timestamp: Date.now()-86400000*1, url:'#',
  },
  {
    id:'n-005', source:'Decrypt', category:'equity',
    headline:'SEC approves first tokenized equity offering under new framework',
    timestamp: Date.now()-86400000*2, url:'#', isBreaking:true,
  },
  {
    id:'n-006', source:'Reuters', category:'commodity',
    headline:'Silver tokenization sees record inflows as industrial demand picks up',
    timestamp: Date.now()-86400000*2, url:'#',
  },
  {
    id:'n-007', source:'Linaz', category:'other',
    headline:'Linaz lists three new RWA assets: Singapore RE, Carbon Credits, and Wheat',
    timestamp: Date.now()-86400000*3, url:'#',
  },
  {
    id:'n-008', source:'CoinDesk', category:'bond',
    headline:'European Central Bank pilot for tokenized sovereign bonds draws 14 banks',
    timestamp: Date.now()-86400000*3, url:'#',
  },
];

export const MOCK_FEATURED: FeaturedListing[] = [
  {
    id:'f-001', assetId:'dubai-re', symbol:'DXB1', name:'Dubai Marina Tower',
    iconSymbol:'DXB', iconColor:'#34d399', category:'real_estate',
    tagline:'Prime Dubai real estate, fully tokenized',
    yieldApr:8.4, minInvest:100, totalValue:24500000,
    backedBy:'Freehold title deed, Dubai Land Department',
    isNew:false, isTrending:true,
  },
  {
    id:'f-002', assetId:'gold', symbol:'XAU', name:'Physical Gold',
    iconSymbol:'XAU', iconColor:'#f59e0b', category:'commodity',
    tagline:'1:1 backed by allocated gold in Zurich',
    minInvest:10, totalValue:180000000,
    backedBy:'Physical gold bars, Zurich Free Ports',
    isNew:false, isTrending:false,
  },
  {
    id:'f-003', assetId:'tbill', symbol:'TBILL', name:'US T-Bill Token',
    iconSymbol:'TBL', iconColor:'#a78bfa', category:'bond',
    tagline:'Short-term US government debt, tokenized',
    yieldApr:5.2, minInvest:50, totalValue:92000000,
    backedBy:'US Treasury Bills via licensed custodian',
    isNew:true, isTrending:false,
  },
];

export const MOCK_YIELD: YieldOpportunity[] = [
  {
    id:'y-001', assetId:'ethereum', symbol:'ETH', name:'ETH Flexible',
    iconSymbol:'ETH', iconColor:'#627eea',
    apr:4.8, apyBonus:5.0, lockupDays:0, minUsdt:10,
    totalStaked:48000000,
  },
  {
    id:'y-002', assetId:'tbill', symbol:'TBILL', name:'T-Bill 30D',
    iconSymbol:'TBL', iconColor:'#a78bfa',
    apr:5.2, lockupDays:30, minUsdt:50,
    totalStaked:12000000, endsAt: Date.now()+86400000*20,
  },
  {
    id:'y-003', assetId:'dubai-re', symbol:'DXB1', name:'Dubai RE Yield',
    iconSymbol:'DXB', iconColor:'#34d399',
    apr:8.4, lockupDays:90, minUsdt:100,
    totalStaked:6500000,
  },
  {
    id:'y-004', assetId:'bitcoin', symbol:'BTC', name:'BTC Flexible',
    iconSymbol:'BTC', iconColor:'#f7931a',
    apr:2.1, lockupDays:0, minUsdt:20,
    totalStaked:95000000,
  },
];

export const MOCK_CATEGORIES: CategoryCard[] = [
  { id:'real_estate', label:'Real Estate', description:'Tokenized property worldwide', assetCount:12, totalTvl:840000000, color:'#34d399', change7d:3.2  },
  { id:'commodity',   label:'Commodity',   description:'Gold, silver, oil and more',  assetCount:8,  totalTvl:620000000, color:'#f59e0b', change7d:1.8  },
  { id:'bond',        label:'Bonds',        description:'Government & corporate debt', assetCount:6,  totalTvl:480000000, color:'#a78bfa', change7d:-0.4 },
  { id:'equity',      label:'Equity',       description:'Tokenized stocks & ETFs',    assetCount:15, totalTvl:320000000, color:'#60a5fa', change7d:2.1  },
  { id:'crypto',      label:'Crypto',       description:'Digital native assets',      assetCount:24, totalTvl:1200000000, color:'#f7931a', change7d:4.6 },
];

export const MOCK_TRENDING: TrendingAsset[] = [
  { assetId:'bitcoin',  symbol:'BTC',  name:'Bitcoin',          iconSymbol:'BTC', iconColor:'#f7931a', price:67842.50, changePct7d:8.4,  reason:'ETF inflows at record high' },
  { assetId:'dubai-re', symbol:'DXB1', name:'Dubai Real Estate', iconSymbol:'DXB', iconColor:'#34d399', price:1420,    changePct7d:5.2,  reason:'New listings this week' },
  { assetId:'gold',     symbol:'XAU',  name:'Gold',              iconSymbol:'XAU', iconColor:'#f59e0b', price:2318.40, changePct7d:3.8,  reason:'Inflation hedge demand' },
  { assetId:'tbill',    symbol:'TBILL',name:'US T-Bill',          iconSymbol:'TBL', iconColor:'#a78bfa', price:98.75,   changePct7d:0.5,  reason:'Rate cut speculation' },
];
