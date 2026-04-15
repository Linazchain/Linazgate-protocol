export type TxType   = 'deposit' | 'withdraw' | 'trade' | 'swap';
export type TxStatus = 'completed' | 'pending' | 'failed';
export interface Transaction {
  id: string; type: TxType; status: TxStatus;
  assetId: string; symbol: string; amount: number;
  valueUsdt: number; fee: number; timestamp: number;
  txHash?: string; note?: string;
}
export interface WalletPosition {
  assetId: string; symbol: string; name: string;
  quantity: number; avgCost: number; currentPrice: number;
  value: number; pnl: number; pnlPct: number;
  allocation: number; color: string;
}
export type Position = WalletPosition;
