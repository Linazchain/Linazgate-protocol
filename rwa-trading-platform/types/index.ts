export interface Asset {
  id: string;
  symbol: string;
  name: string;
  icon?: string;
  balance: number;
  usdValue: number;
  price: number;
  change24h: number;
  network?: string;
  contractAddress?: string;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'trade' | 'transfer';
  asset: string;
  amount: number;
  usdValue: number;
  status: 'completed' | 'pending' | 'failed' | 'processing';
  timestamp: number;
  txHash?: string;
  from?: string;
  to?: string;
  fee?: number;
  confirmations?: number;
}

export interface WalletConnection {
  connected: boolean;
  address?: string;
  network?: string;
  walletType?: 'metamask' | 'walletconnect' | 'trust' | 'coinbase' | 'ledger' | 'trezor';
  chainId?: number;
}

export interface UserPreferences {
  hideSmallBalances: boolean;
  defaultWallet: 'spot' | 'funding';
  transactionNotifications: {
    deposit: boolean;
    withdrawal: boolean;
    trade: boolean;
    lowBalance: boolean;
  };
  balanceVisible: boolean;
}
