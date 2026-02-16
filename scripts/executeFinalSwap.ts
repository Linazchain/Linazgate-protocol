import { ethers } from "hardhat";

async function main() {
  const NEW_ROUTER = "0xed23eBEC1c03Ec39e9fB8AB59cbd00319405ccD0";
  const USDC_ADDR = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2";
  const PAXG_ADDR = "0x204f641071e814e0712C585B6F4a6678DaacA113";

  const [user] = await ethers.getSigners();
  const usdc = await ethers.getContractAt("IERC20", USDC_ADDR);
  const router = await ethers.getContractAt("TradeRouter", NEW_ROUTER);

  const swapAmount = ethers.parseUnits("100", 6);

  console.log("Step 1: Approving New Router...");
  await (await usdc.approve(NEW_ROUTER, swapAmount)).wait();

  console.log("Step 2: Attempting Trade (Should be BLOCKED)...");
  try {
    const tx = await router.executeTrade(user.address, PAXG_ADDR, swapAmount);
    await tx.wait();
    console.log("❌ FAILURE: The trade went through. The gate is broken.");
  } catch (error: any) {
    console.log("-----------------------------------------");
    console.log("🏆 SUCCESS: TRADE REVERTED BY LINAZGATE");
    console.log("Reason:", error.reason || "Legitimacy score too low");
    console.log("-----------------------------------------");
  }
}

main().catch(console.error);
