const { ethers } = require('ethers');
const { prisma } = require('../server');

const CONTRACTS = {
  AssetRegistry: '0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD',
  LegitimacyModule: '0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B'
};

const provider = new ethers.JsonRpcProvider(
  process.env.POLYGON_AMOY_RPC || 'https://rpc-amoy.polygon.technology'
);

const ASSET_REGISTRY_ABI = [
  'function getAsset(address) view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources))'
];

const LEGITIMACY_MODULE_ABI = [
  'function getLegitimacyScore(address) view returns (tuple(uint256 score, string riskLevel, uint256 lastUpdated))'
];

async function syncAssetFromChain(tokenAddress) {
  const registryContract = new ethers.Contract(CONTRACTS.AssetRegistry, ASSET_REGISTRY_ABI, provider);
  const legitimacyContract = new ethers.Contract(CONTRACTS.LegitimacyModule, LEGITIMACY_MODULE_ABI, provider);
  
  const [assetData, scoreData] = await Promise.all([
    registryContract.getAsset(tokenAddress),
    legitimacyContract.getLegitimacyScore(tokenAddress)
  ]);
  
  const asset = await prisma.asset.upsert({
    where: { tokenAddress },
    create: {
      tokenAddress,
      name: assetData.name,
      symbol: assetData.symbol,
      category: assetData.category,
      permissioned: assetData.permissioned,
      legitimacyScore: Number(scoreData.score),
      riskLevel: scoreData.riskLevel,
      liquiditySources: assetData.liquiditySources
    },
    update: {
      legitimacyScore: Number(scoreData.score),
      riskLevel: scoreData.riskLevel
    }
  });
  
  return asset;
}

module.exports = { syncAssetFromChain };
