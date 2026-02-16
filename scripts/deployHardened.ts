import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";

  console.log("🚀 Deploying Hardened LinazGate V1.1...");

  const Legitimacy = await ethers.getContractFactory("LegitimacyModule");
  const legitimacy = await Legitimacy.deploy();
  await legitimacy.waitForDeployment();
  const legAddr = await legitimacy.getAddress();

  const Router = await ethers.getContractFactory("TradeRouter");
  const router = await Router.deploy(REGISTRY_ADDR, legAddr);
  await router.waitForDeployment();
  const routerAddr = await router.getAddress();

  console.log("\n--- DEPLOYMENT SUCCESS ---");
  console.log(`New Legitimacy Module: ${legAddr}`);
  console.log(`New Trade Router:     ${routerAddr}`);
  console.log("--------------------------");
}

main().catch(console.error);
