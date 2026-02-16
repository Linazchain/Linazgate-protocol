import { ethers } from "hardhat";

async function main() {
  const NEW_LEGITIMACY = "0xeaA33f7DeA0c7EbD574BeEE1012F6F31ed335084";
  const PAXG_ADDR = "0x204f641071e814e0712C585B6F4a6678DaacA113";

  const legitimacy = await ethers.getContractAt("LegitimacyModule", NEW_LEGITIMACY);

  console.log("⚠️ Setting PAXG score to 20 on NEW Security Module...");
  const tx = await legitimacy.setLegitimacyScore(PAXG_ADDR, 20);
  await tx.wait();
  
  console.log("✅ Score set. Current Threshold is 40.");
}

main().catch(console.error);
