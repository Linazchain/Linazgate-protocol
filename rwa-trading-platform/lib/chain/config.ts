export const CHAIN_CONFIG = {
  80002: {
    name: 'Polygon Amoy',
    rpcUrl: process.env.NEXT_PUBLIC_RPC_URL ?? 'https://rpc-amoy.polygon.technology',
    blockExplorer: 'https://amoy.polygonscan.com',
    nativeCurrency: { name:'MATIC', symbol:'MATIC', decimals:18 },
    contracts: {
      AssetRegistry:    process.env.NEXT_PUBLIC_ASSET_REGISTRY    ?? '0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD',
      LegitimacyModule: process.env.NEXT_PUBLIC_LEGITIMACY_MODULE ?? '0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B',
      TradeRouter:      process.env.NEXT_PUBLIC_TRADE_ROUTER      ?? '0xc7689b7cfA2414e5046c7FF1b14e27d58999EC78',
      LiquidityAdapter: process.env.NEXT_PUBLIC_LIQUIDITY_ADAPTER ?? '0x5D40268Bd5E290aaf0419370400fa300f2ec64cC',
    },
    tokens: {
      USDY: process.env.NEXT_PUBLIC_USDY ?? '0x185fcDd05F02d92305818221a2abCA23e8779A6c',
      PAXG: process.env.NEXT_PUBLIC_PAXG ?? '0x204f641071e814e0712C585B6F4a6678DaacA113',
      SLVR: process.env.NEXT_PUBLIC_SLVR ?? '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    },
  },
  137: {
    name: 'Polygon',
    rpcUrl: process.env.NEXT_PUBLIC_POLYGON_RPC ?? 'https://polygon-rpc.com',
    blockExplorer: 'https://polygonscan.com',
    nativeCurrency: { name:'MATIC', symbol:'MATIC', decimals:18 },
    contracts: { AssetRegistry:'', LegitimacyModule:'', TradeRouter:'', LiquidityAdapter:'' },
    tokens: {},
  },
} as const;

export type SupportedChainId = keyof typeof CHAIN_CONFIG;
export const DEFAULT_CHAIN_ID: SupportedChainId = 80002;
