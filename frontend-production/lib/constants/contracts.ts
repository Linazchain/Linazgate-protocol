export const CONTRACTS = {
  AssetRegistry: process.env.NEXT_PUBLIC_ASSET_REGISTRY as string,
  TradeRouter: process.env.NEXT_PUBLIC_TRADE_ROUTER as string,
  LegitimacyModule: process.env.NEXT_PUBLIC_LEGITIMACY_MODULE as string,
};

export const CHAIN_ID = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '80002');

export const RPC_URL = 'https://rpc-amoy.polygon.technology';
