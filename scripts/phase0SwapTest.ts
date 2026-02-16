import { ethers } from "hardhat";

async function main() {
  const ROUTER_ADDR = "0xed23eBEC1c03Ec39e9fB8AB59cbd00319405ccD0";
  const LEGITIMACY_ADDR = "0xeaA33f7DeA0c7EbD574BeEE1012F6F31ed335084";
  const USDC_ADDR = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2";
  const PAXG_ADDR = "0x204f641071e814e0712C585B6F4a6678DaacA113";

  const [signer] = await ethers.getSigners();
  const router = await ethers.getContractAt("TradeRouter", ROUTER_ADDR);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);
  const usdc = await ethers.getContractAt("IERC20", USDC_ADDR);

  console.log("\n🧪 STARTING PHASE 0 ATOMIC PROOF: USDC -> PAXG");
  console.log("================================================");

  // 1. SET PASSING SCORE (Lifting the Gate)
  console.log("1. Setting PAXG Legitimacy Score to 90...");
  await (await legitimacy.setLegitimacyScore(PAXG_ADDR, 90)).wait();
  console.log("✅ Gate Lifted.");

  // 2. APPROVE
  const swapAmount = ethers.parseUnits("10", 6); // 10 USDC
  console.log(`2. Approving ${ethers.formatUnits(swapAmount, 6)} USDC for Router...`);
  await (await usdc.approve(ROUTER_ADDR, swapAmount)).wait();
  console.log("✅ Approval confirmed.");

  // 3. EXECUTE SWAP
  console.log("3. Calling TradeRouter.executeTrade()...");
  try {
    const tx = await router.executeTrade(signer.address, PAXG_ADDR, swapAmount);
    const receipt = await tx.wait();
    
    console.log("\n----------------------------------------------------");
    console.log("🏆 PROOF OF LIFE ATTAINED");
    console.log(`Transaction Hash: ${receipt?.hash}`);
    console.log(`Status: Swapped USDC for PAXG through LinazGate`);
    console.log("----------------------------------------------------");
  } catch (error: any) {
    console.error("\n❌ ATOMIC PROOF FAILED");
    console.error("Reason:", error.reason || error.message);
  }
}

main().catch(console.error);
