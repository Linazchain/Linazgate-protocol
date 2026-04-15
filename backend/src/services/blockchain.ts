import { ethers } from 'ethers';
import { prisma } from '../server';

const CONTRACTS = {
  AssetRegistry:    process.env.ASSET_REGISTRY    ?? '0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD',
  LegitimacyModule: process.env.LEGITIMACY_MODULE ?? '0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B',
  TradeRouter:      process.env.TRADE_ROUTER      ?? '0xc7689b7cfA2414e5046c7FF1b14e27d58999EC78',
};

const provider = new ethers.JsonRpcProvider(
  process.env.POLYGON_AMOY_RPC ?? 'https://rpc-amoy.polygon.technology'
);

const ASSET_REGISTRY_ABI = [
  'function getAsset(address) view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources))',
  'function getAllAssets() view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources)[])',
  'function isRegistered(address) view returns (bool)',
];

const LEGITIMACY_ABI = [
  'function getLegitimacyScore(address) view returns (tuple(uint256 score, string riskLevel, uint256 lastUpdated))',
  'function isTradePermitted(address) view returns (bool)',
];

const TRADE_ROUTER_ABI = [
  'event TradeExecuted(address indexed user, address indexed asset, uint256 amountIn, uint256 amountOut, uint256 fee)',
];

export async function syncAssetFromChain(tokenAddress: string) {
  const registry    = new ethers.Contract(CONTRACTS.AssetRegistry,    ASSET_REGISTRY_ABI, provider);
  const legitimacy  = new ethers.Contract(CONTRACTS.LegitimacyModule, LEGITIMACY_ABI,     provider);

  const [assetData, scoreData] = await Promise.all([
    registry.getAsset(tokenAddress),
    legitimacy.getLegitimacyScore(tokenAddress),
  ]);

  const asset = await (prisma as any).asset.upsert({
    where:  { tokenAddress },
    create: {
      tokenAddress,
      name:             assetData.name,
      symbol:           assetData.symbol,
      category:         assetData.category,
      permissioned:     assetData.permissioned,
      legitimacyScore:  Number(scoreData.score),
      riskLevel:        scoreData.riskLevel,
      liquiditySources: [...assetData.liquiditySources],
    },
    update: {
      legitimacyScore: Number(scoreData.score),
      riskLevel:       scoreData.riskLevel,
    },
  });

  return asset;
}

export async function syncAllAssetsFromChain() {
  const registry  = new ethers.Contract(CONTRACTS.AssetRegistry, ASSET_REGISTRY_ABI, provider);
  const allAssets = await registry.getAllAssets();
  const results   = await Promise.allSettled(
    allAssets.map((a: any) => syncAssetFromChain(a.token))
  );
  return results.filter(r => r.status === 'fulfilled').length;
}

export async function indexTradeEvents(fromBlock = 0) {
  const router = new ethers.Contract(CONTRACTS.TradeRouter, TRADE_ROUTER_ABI, provider);
  const events = await router.queryFilter('TradeExecuted', fromBlock, 'latest');

  for (const evt of events) {
    const e = evt as ethers.EventLog;
    try {
      await (prisma as any).trade.upsert({
        where:  { txHash: e.transactionHash },
        create: {
          txHash:      e.transactionHash,
          userAddress: e.args[0].toLowerCase(),
          assetAddress:e.args[1],
          tokenIn:     '',
          tokenOut:    e.args[1],
          amountIn:    parseFloat(ethers.formatUnits(e.args[2], 18)),
          amountOut:   parseFloat(ethers.formatUnits(e.args[3], 18)),
          fee:         parseFloat(ethers.formatUnits(e.args[4], 18)),
          blockNumber: e.blockNumber,
          status:      'confirmed',
        },
        update: {},
      });
    } catch {}
  }
  return events.length;
}

export { provider, CONTRACTS };
