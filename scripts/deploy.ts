import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Deploying LinazGate Phase 0 to Polygon Amoy...");

  const [deployer] = await ethers.getSigners();
  console.log("📝 Deployer address:", deployer.address);

  // 1. Deploy AssetRegistry
  console.log("\n1. Deploying AssetRegistry...");
  const AssetRegistry = await ethers.getContractFactory("AssetRegistry");
  const assetRegistry = await AssetRegistry.deploy();
  await assetRegistry.waitForDeployment();
  console.log("   ✅ AssetRegistry deployed to:", await assetRegistry.getAddress());

  // 2. Deploy FeeModule
  console.log("\n2. Deploying FeeModule...");
  const treasury = process.env.TREASURY_ADDRESS || deployer.address;
  console.log("   💰 Treasury address:", treasury);
  
  const FeeModule = await ethers.getContractFactory("FeeModule");
  const feeModule = await FeeModule.deploy(treasury);
  await feeModule.waitForDeployment();
  console.log("   ✅ FeeModule deployed to:", await feeModule.getAddress());

  // 3. Deploy LegitimacyModule
  console.log("\n3. Deploying LegitimacyModule...");
  const LegitimacyModule = await ethers.getContractFactory("LegitimacyModule");
  const legitimacyModule = await LegitimacyModule.deploy();
  await legitimacyModule.waitForDeployment();
  console.log("   ✅ LegitimacyModule deployed to:", await legitimacyModule.getAddress());

  // 4. Deploy TradeRouter (links all modules)
  console.log("\n4. Deploying TradeRouter...");
  const TradeRouter = await ethers.getContractFactory("TradeRouter");
  const tradeRouter = await TradeRouter.deploy(
    await assetRegistry.getAddress(),
    await feeModule.getAddress(),
    await legitimacyModule.getAddress()
  );
  await tradeRouter.waitForDeployment();
  console.log("   ✅ TradeRouter deployed to:", await tradeRouter.getAddress());

  // Summary
  console.log("\n🎯 Phase 0 Deployment Complete!");
  console.log("=================================");
  console.log("📋 Contract Addresses:");
  console.log("   AssetRegistry:", await assetRegistry.getAddress());
  console.log("   FeeModule:", await feeModule.getAddress());
  console.log("   LegitimacyModule:", await legitimacyModule.getAddress());
  console.log("   TradeRouter:", await tradeRouter.getAddress());
  console.log("\n🌐 Network: Polygon Amoy (Testnet)");
  console.log("👤 Deployer:", deployer.address);
  console.log("\n✅ Next steps:");
  console.log("   1. Verify contracts on Polygonscan");
  console.log("   2. Add initial asset listings");
  console.log("   3. Test trade execution");
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
