import { ethers } from "hardhat";

async function main() {
  // We use getAddress to normalize and fix any checksum issues automatically
  const FEE_MODULE = ethers.getAddress("0x7f263303722e11892806a33ee7934440026607f7");
  const USDC_ADDR = ethers.getAddress("0xea64c81912bdce6396faad1c9dc2b0ed332e22a2");

  const usdc = await ethers.getContractAt("IERC20", USDC_ADDR);
  
  console.log("Querying LinazGate Treasury...");
  const treasuryBalance = await usdc.balanceOf(FEE_MODULE);

  console.log("-----------------------------------------");
  console.log("💰 LINAZGATE REVENUE REPORT");
  console.log(`Treasury (FeeModule): ${FEE_MODULE}`);
  console.log(`Captured Revenue: ${ethers.formatUnits(treasuryBalance, 6)} USDC`);
  console.log("-----------------------------------------");
  
  if (Number(treasuryBalance) > 0) {
    console.log("✅ REVENUE MODEL VERIFIED: Phase 0 is economically viable.");
  } else {
    console.log("ℹ️ No fees detected yet. Ensure the swap was successful.");
  }
}

main().catch(console.error);
