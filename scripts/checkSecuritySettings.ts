import { ethers } from "hardhat";

async function main() {
  const LEGITIMACY_ADDR = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";
  const ROUTER_ADDR = "0xAee344c100C418c6C65E312dE42ea7105713Ac78";

  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);
  
  // Let's see what the threshold is set to
  try {
    const threshold = await legitimacy.minLegitimacyThreshold();
    console.log(`🛡️  Current Security Threshold: ${threshold}`);
    
    const isAllowed = await legitimacy.isTradePermitted("0x204f641071e814e0712C585B6F4a6678DaacA113");
    console.log(`🚫 Is PAXG trade permitted by LegitimacyModule? ${isAllowed}`);
  } catch (e) {
    console.log("Could not find threshold variable. Investigating TradeRouter logic...");
  }
}

main().catch(console.error);
