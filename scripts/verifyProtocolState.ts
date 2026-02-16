import { ethers } from "hardhat";

async function main() {
  const ROUTER_ADDR = "0xAee344c100C418c6C65E312dE42ea7105713Ac78";
  const USDC_ADDR = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2";

  const router = await ethers.getContractAt("TradeRouter", ROUTER_ADDR);
  const usdc = await ethers.getContractAt("IERC20", USDC_ADDR);

  // 1. Get the actual FeeModule address from the Router
  const feeModuleAddr = await router.feeModule();
  console.log(`🔍 Router is linked to FeeModule at: ${feeModuleAddr}`);

  // 2. Get the actual AssetRegistry address from the Router
  const registryAddr = await router.assetRegistry();
  console.log(`🔍 Router is linked to AssetRegistry at: ${registryAddr}`);

  // 3. Check the balance of THAT FeeModule
  const balance = await usdc.balanceOf(feeModuleAddr);
  console.log("-----------------------------------------");
  console.log(`💰 ACTUAL TREASURY REVENUE: ${ethers.formatUnits(balance, 6)} USDC`);
  console.log("-----------------------------------------");
}

main().catch(console.error);
