import { ethers } from "hardhat";

async function main() {
  const REGISTRY_ADDR = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const SLVR_ADDR = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";

  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY_ADDR);

  console.log("🔓 Syncing SLVR with the Asset Registry...");
  
  // Note: Using registerAsset which is the standard in your V1 architecture
  try {
    const tx = await registry.registerAsset(
      SLVR_ADDR, 
      "Silver Token", 
      "SLVR", 
      "Precious Metals"
    );
    await tx.wait();
    console.log("✅ SLVR is now registered.");
  } catch (error: any) {
    if (error.message.includes("already registered")) {
        console.log("ℹ️ SLVR was already registered.");
    } else {
        console.error("❌ Registry Error:", error.message);
    }
  }
}

main().catch(console.error);
