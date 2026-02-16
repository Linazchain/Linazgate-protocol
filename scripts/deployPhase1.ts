import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY_ADDR = "0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B";
  const TREASURY = "0x1a09f5DF7aDF4299B7b9ac35ED049ee952C717ad";

  // 1. Deploy Adapter (Mocking Oracle + Liquidity)
  const Adapter = await ethers.getContractFactory("MockUniversalAdapter");
  const adapter = await Adapter.deploy();
  await adapter.waitForDeployment();
  const adapterAddr = await adapter.getAddress();

  // 2. Deploy Final TradeRouter
  const Router = await ethers.getContractFactory("TradeRouter");
  const router = await Router.deploy(REGISTRY_ADDR, LEGITIMACY_ADDR, TREASURY, adapterAddr);
  await router.waitForDeployment();
  const routerAddr = await router.getAddress();

  console.log(`✅ Phase 1 Router: ${routerAddr}`);
  console.log(`✅ Liquidity Adapter: ${adapterAddr}`);

  // 3. Step 3: Registering Portfolio
  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);

  const assets = [
    { name: "Ondo USDY", symbol: "USDY", addr: "0x185fcDd05F02d92305818221a2abCA23e8779A6c", score: 99 },
    { name: "Paxos Gold", symbol: "PAXG", addr: "0x204f641071e814e0712C585B6F4a6678DaacA113", score: 85 },
    { name: "Silver Token", symbol: "SLVR", addr: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e", score: 70 }
  ];

  for (const asset of assets) {
    console.log(`Registering ${asset.symbol}...`);
    // Ensure asset is in registry (ignoring if already exists)
    try { await registry.addAsset(asset.addr, asset.name, asset.symbol, "RWA", false); } catch(e) {}
    await legitimacy.setLegitimacyScore(asset.addr, asset.score);
  }
}

main().catch(console.error);
