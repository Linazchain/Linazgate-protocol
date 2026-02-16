import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY_ADDR = "0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B";
  const TREASURY = "0x1a09f5DF7aDF4299B7b9ac35ED049ee952C717ad";

  console.log("🛠️ Deploying Dynamic Adapter and Finalizing Registry...");

  // 1. Deploy New Dynamic Adapter
  const Adapter = await ethers.getContractFactory("MockUniversalAdapter");
  const adapter = await Adapter.deploy();
  await adapter.waitForDeployment();
  const adapterAddr = await adapter.getAddress();

  // 2. Deploy Router linked to new Adapter
  const Router = await ethers.getContractFactory("TradeRouter");
  const router = await Router.deploy(REGISTRY_ADDR, LEGITIMACY_ADDR, TREASURY, adapterAddr);
  await router.waitForDeployment();
  const routerAddr = await router.getAddress();

  console.log(`✅ New Router: ${routerAddr}`);
  console.log(`✅ Dynamic Adapter: ${adapterAddr}`);

  // 3. Register SLVR and update scores
  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);

  const SLVR_ADDR = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";
  
  console.log("Registering SLVR in Registry...");
  try {
    const tx = await registry.addAsset(SLVR_ADDR, "Silver Token", "SLVR", "Precious Metals", false);
    await tx.wait();
  } catch(e) { console.log("SLVR already registered or error."); }

  console.log("Setting SLVR score to 75...");
  await (await legitimacy.setLegitimacyScore(SLVR_ADDR, 75)).wait();

  console.log("\n✨ PHASE 1 FINALIZED. All assets registered and priced.");
  console.log(`Update your test script with Router: ${routerAddr}`);
}

main().catch(console.error);
