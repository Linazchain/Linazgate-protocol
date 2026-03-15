/**
 * Wallet types — balances, positions, transactions.
 */

export type TxType    = 'deposit' | 'withdraw' | 'trade' | 'swap';
export type TxStatus  = 'completed' | 'pending' | 'failed';
export type TxFilter  = 'all' | TxType;

export interface Transaction {
  id:        string;
  type:      TxType;
  status:    TxStatus;
  assetId:   string;
  symbol:    string;
  amount:    number;      // asset units
  valueUsdt: number;      // USDT value at time of tx
  fee:       number;      // USDT fee
  hash?:     string;      // on-chain tx hash if applicable
  note?:     string;      // e.g. "Swap BTC → ETH"
  timestamp: number;
}

export interface WalletPosition {
  assetId:      string;
  symbol:       string;
  name:         string;
  iconSymbol:   string;
  iconColor:    string;
  quantity:     number;
  avgCost:      number;   // avg buy price USDT
  currentPrice: number;
  valueUsdt:    number;
  costBasis:    number;
  pnl:          number;   // unrealized PNL USDT
  pnlPct:       number;
  allocation:   number;   // % of total portfolio
}
