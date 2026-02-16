import { ethers } from "hardhat";

async function main() {
  const LEGITIMACY_ADDR = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";
  const PAXG_ADDR = "0x204f641071e814e0712C585B6F4a6678DaacA113";

  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);

  console.log("⚠️  EMERGENCY: Dropping PAXG score to 20...");
  const tx = await legitimacy.setLegitimacyScore(PAXG_ADDR, 20);
  await tx.wait();

  const scoreData = await legitimacy.getLegitimacyScore(PAXG_ADDR);
  console.log(`✅ Update Confirmed. New Score: ${scoreData.score}/100`);
  console.log(`✅ Risk Level: ${scoreData.riskLevel}`);
}

main().catch(console.error);
