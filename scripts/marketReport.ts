import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY_ADDR = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";

  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);

  console.log("Fetching assets from registry...");
  const assets = await registry.getAllAssets();

  console.log("\n🌍 LINAZGATE GLOBAL MARKET OVERVIEW");
  console.log("====================================");

  for (const asset of assets) {
    // Access the 'token' field from the struct
    const tokenAddr = asset.token;
    const scoreData = await legitimacy.getLegitimacyScore(tokenAddr);
    
    console.log(`🔹 Asset: ${asset.name} (${asset.symbol})`);
    console.log(`   Address: ${tokenAddr}`);
    console.log(`   Category: ${asset.category}`);
    console.log(`   Legitimacy Score: ${scoreData.score}/100 (${scoreData.riskLevel} RISK)`);
    console.log(`   Status: ${asset.permissioned ? "Permissioned" : "Permissionless"}`);
    console.log("------------------------------------");
  }
}

main().catch(console.error);
