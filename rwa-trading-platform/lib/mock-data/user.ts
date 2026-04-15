const B=1736942400000, D=86400000;
export const MOCK_USER = {id:'usr_demo',name:'Linaz User',email:'user@linaz.app',joinedAt:B-D*90};
export const MOCK_NOTIFICATIONS = [
  {id:'n-001',type:'price_alert',title:'BTC Price Alert',      body:'Bitcoin crossed $67,000',               timestamp:B-3600000,  read:false},
  {id:'n-002',type:'trade_fill', title:'Order Filled',         body:'Buy 0.05 BTC @ $65,000 filled',         timestamp:B-7200000,  read:false},
  {id:'n-003',type:'news',       title:'Dubai RE Market Update',body:'Dubai tokenized RE hits $2.5B TVL',    timestamp:B-86400000, read:true },
  {id:'n-004',type:'price_alert',title:'ETH Price Alert',      body:'Ethereum dropped below $3,500',         timestamp:B-172800000,read:true },
];
