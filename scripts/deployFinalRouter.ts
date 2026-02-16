import { ethers } from "hardhat";

async function main() {
  const REGISTRY = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY = "0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B";
  const TREASURY = "0x1a09f5DF7aDF4299B7b9ac35ED049ee952C717ad"; // Your deployer/owner wallet

  console.log("🚀 Deploying Final Hardened TradeRouter...");

  const Router = await ethers.getContractFactory("TradeRouter");
  const router = await Router.deploy(REGISTRY, LEGITIMACY, TREASURY);
  await router.waitForDeployment();
  
  console.log("\n--- DEPLOYMENT SUCCESS ---");
  console.log(`Final Router Address: ${await router.getAddress()}`);
  console.log("--------------------------");
}

main().catch(console.error);
