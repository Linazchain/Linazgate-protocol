import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const ROUTER_ADDR = "0xed23eBEC1c03Ec39e9fB8AB59cbd00319405ccD0";
  const LEGITIMACY_ADDR = "0xeaA33f7DeA0c7EbD574BeEE1012F6F31ed335084";

  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);
  const assets = await registry.getAllAssets();

  console.log("\n====================================================");
  console.log("🛠️  LINAZGATE DEV HANDOVER: PHASE 0 ARCHITECTURE");
  console.log("====================================================\n");

  console.log("📂 CORE INFRASTRUCTURE");
  console.log(`- Registry:   ${REGISTRY_ADDR}`);
  console.log(`- Security:   ${LEGITIMACY_ADDR}`);
  console.log(`- Gateway:    ${ROUTER_ADDR}`);
  console.log("\n----------------------------------------------------");

  console.log("💎 RWA ASSET CONTEXT (ON-CHAIN DATA)");
  
  for (const asset of assets) {
    console.log(`\n🔹 ${asset.symbol} (${asset.name})`);
    console.log(`   Type:     ${asset.category}`);
    console.log(`   Address:  ${asset.token}`);
    
    // Code context explanation based on category
    if (asset.category === "Precious Metals") {
      console.log("   Context:  Physical-backed asset. Code assumes 1:1 gold parity.");
    } else if (asset.category === "Government Bonds") {
      console.log("   Context:  Yield-bearing RWA. Code treats as high-compliance asset.");
    }
  }

  console.log("\n----------------------------------------------------");
  console.log("💻 DEVELOPER QUICK-START (THE 'GATE' LOGIC)");
  console.log("The following logic is now ENFORCED in the TradeRouter:");
  console.log("\n  function executeTrade(...) {");
  console.log("    // 1. Check if asset is in Registry");
  console.log("    // 2. Check LegitimacyModule.isTradePermitted(token)");
  console.log("    // 3. If Score < Threshold(40) -> REVERT");
  console.log("  }");
  console.log("\n====================================================");
}

main().catch(console.error);
