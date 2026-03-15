import type { User, AppNotification } from '@/types/user';

export const MOCK_USER: User = {
  id:       'usr-001',
  name:     'Linaz User',
  email:    'user@linaz.com',
  kycStatus: 'verified',
  kycLevel:  2,
  joinedAt:  Date.now() - 86400000 * 90,
  preferences: {
    currency:        'USD',
    language:        'en',
    biometrics:      true,
    twoFactor:       false,
    priceAlerts:     true,
    tradeAlerts:     true,
    newsAlerts:      false,
    balancesVisible: true,
  },
  wallets: [
    { id:'w-001', label:'Main Wallet',  address:'0x1a2b...3c4d', type:'evm',     isDefault:true  },
    { id:'w-002', label:'Cold Storage', address:'0x9f8e...7d6c', type:'evm',     isDefault:false },
    { id:'w-003', label:'BTC Wallet',   address:'bc1q...xy9z',   type:'bitcoin', isDefault:false },
  ],
};

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id:'notif-001', type:'price_alert', title:'BTC hit $68,000',          body:'Bitcoin crossed your target price of $68,000.',                   symbol:'BTC',  assetId:'bitcoin',  read:false, timestamp:Date.now()-1800000    },
  { id:'notif-002', type:'trade_fill',  title:'Limit order filled',        body:'Your limit buy of 0.05 BTC at $65,000 has been executed.',         symbol:'BTC',  assetId:'bitcoin',  read:false, timestamp:Date.now()-3600000    },
  { id:'notif-003', type:'news',        title:'Breaking: Dubai RE hits $2.5B TVL', body:'Dubai tokenized real estate market hits milestone.',         symbol:'DXB1', assetId:'dubai-re', read:false, timestamp:Date.now()-7200000    },
  { id:'notif-004', type:'price_alert', title:'XAU above $2,300',          body:'Gold crossed $2,300 for the first time this month.',              symbol:'XAU',  assetId:'gold',     read:true,  timestamp:Date.now()-86400000   },
  { id:'notif-005', type:'trade_fill',  title:'Swap completed',             body:'Swapped 0.5 ETH → 814 USDT successfully.',                       symbol:'ETH',  assetId:'ethereum', read:true,  timestamp:Date.now()-86400000*1 },
  { id:'notif-006', type:'news',        title:'BlackRock T-Bill fund hits $10B', body:'BlackRock expands tokenized Treasury fund to $10B AUM.',     read:true,  timestamp:Date.now()-86400000*2 },
  { id:'notif-007', type:'trade_fill',  title:'Market buy executed',        body:'Bought 2 XAU at $2,318.40. Total: $4,636.80 USDT.',              symbol:'XAU',  assetId:'gold',     read:true,  timestamp:Date.now()-86400000*3 },
  { id:'notif-008', type:'price_alert', title:'ETH below $3,500',           body:'Ethereum dropped below your alert price of $3,500.',             symbol:'ETH',  assetId:'ethereum', read:true,  timestamp:Date.now()-86400000*3 },
];
