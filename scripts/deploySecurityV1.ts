import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const FEE_MODULE_ADDR = "0xC37E83C053Cb35e725E84037E030AB0804108798";

  console.log("🚀 Deploying Security V1 Contracts...");

  // 1. Deploy New LegitimacyModule
  const Legitimacy = await ethers.getContractFactory("LegitimacyModule");
  const legitimacy = await Legitimacy.deploy();
  await legitimacy.waitForDeployment();
  const legitimacyAddr = await legitimacy.getAddress();
  console.log(`✅ LegitimacyModule V1 deployed to: ${legitimacyAddr}`);

  // 2. Deploy New TradeRouter (Linked to the new LegitimacyModule)
  const Router = await ethers.getContractFactory("TradeRouter");
  const router = await Router.deploy(REGISTRY_ADDR, FEE_MODULE_ADDR, legitimacyAddr);
  await router.waitForDeployment();
  const routerAddr = await router.getAddress();
  console.log(`✅ TradeRouter V1 deployed to: ${routerAddr}`);

  console.log("\n--- DEPLOYMENT SUMMARY ---");
  console.log(`New Router: ${routerAddr}`);
  console.log(`New Legitimacy: ${legitimacyAddr}`);
  console.log("--------------------------");
}

main().catch(console.error);
