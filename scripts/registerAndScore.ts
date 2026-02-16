import { ethers } from "hardhat";

async function main() {
  const REGISTRY = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";
  
  // These are the addresses from your deployment output:
  const PAXG = "0x204f641071e814e0712C585B6F4a6678DaacA113";
  const POOL = "0xBeA07064cD1FC9C6add225E6Caa1Fe24c5f388a4";

  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY);

  console.log("Registering PAXG in AssetRegistry...");
  const regTx = await registry.registerAsset(
    PAXG, 
    "Paxos Gold", 
    "PAXG", 
    "Precious Metals", 
    false, 
    [POOL]
  );
  await regTx.wait();
  console.log("✅ Registration successful.");

  console.log("Setting Legitimacy Score to 98...");
  const scoreTx = await legitimacy.setLegitimacyScore(PAXG, 98);
  await scoreTx.wait();
  console.log("✅ Score updated.");

  console.log("--- PHASE 0 STATUS: READY FOR SWAP ---");
}

main().catch(console.error);
