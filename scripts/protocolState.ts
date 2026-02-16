import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY_ADDR = "0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B";
  const ROUTER_ADDR = "0x0092EA6eEfdb7A8eBb63fE87eF92f53162869027";

  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY_ADDR);
  const assets = await registry.getAllAssets();

  console.log("\n====================================================");
  console.log("🏛️  LINAZGATE PROTOCOL: LIVE MARKET OVERVIEW");
  console.log("====================================================\n");

  for (const asset of assets) {
    const score = await legitimacy.getLegitimacyScore(asset.token);
    const isGated = await legitimacy.isTradePermitted(asset.token);
    
    console.log(`🔹 ${asset.symbol} | ${asset.name}`);
    console.log(`   Registry Status: ✅ Verified`);
    console.log(`   Security Score:  ${score.score}/100 [${score.riskLevel}]`);
    console.log(`   Trade Status:    ${isGated ? "🔓 OPEN" : "🔒 BLOCKED"}`);
    console.log("----------------------------------------------------");
  }

  console.log("\n🚀 PROTOCOL GATEWAY READY FOR FRONTEND INTEGRATION");
}

main().catch(console.error);
