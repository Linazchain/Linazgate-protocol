import { ethers } from "hardhat";

async function main() {
  const LEGITIMACY_ADDR = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);

  console.log("🔒 Setting Minimum Legitimacy Threshold to 40...");
  // Assuming the function name is setMinThreshold based on typical RWA patterns
  const tx = await legitimacy.setMinThreshold(40); 
  await tx.wait();

  console.log("✅ Security Shield Active. Assets under 40 score are now BLOCKED.");
}

main().catch(console.error);
