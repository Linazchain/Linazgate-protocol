export type TxStatus = 'idle' | 'pending' | 'confirming' | 'confirmed' | 'failed';

export interface TokenBalance {
  address:   string;
  symbol:    string;
  name:      string;
  decimals:  number;
  raw:       bigint;
  formatted: string;
  usdValue?: number;
}

export interface GasEstimate {
  gasLimit:             bigint;
  gasPrice:             bigint;
  maxFeePerGas?:        bigint;
  maxPriorityFeePerGas?: bigint;
  totalFeeWei:          bigint;
  totalFeeEth:          string;
  totalFeeUsd?:         number;
}

export interface OnChainTx {
  hash:        string;
  status:      TxStatus;
  chainId:     number;
  from:        string;
  to:          string;
  value:       bigint;
  gasUsed?:    bigint;
  blockNumber?: number;
  timestamp?:  number;
  trade?: {
    tokenIn:   string;
    tokenOut:  string;
    amountIn:  bigint;
    amountOut: bigint;
    fee:       bigint;
  };
}

export interface LegitimacyScore {
  score:       number;
  riskLevel:   'LOW' | 'MEDIUM' | 'HIGH';
  lastUpdated: number;
  isPermitted: boolean;
}

export interface RegisteredAsset {
  token:            string;
  name:             string;
  symbol:           string;
  category:         string;
  permissioned:     boolean;
  liquiditySources: string[];
  legitimacy?:      LegitimacyScore;
}
