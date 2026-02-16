import { ethers } from "hardhat";
async function main() {
  const [deployer] = await ethers.getSigners();
  const assetRegistry = await ethers.getContractAt("AssetRegistry", "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD");
  // Using deployer's address as a mock token for testing
  const mockTokenAddress = deployer.address;
  const tx = await assetRegistry.registerAsset(
    mockTokenAddress,
    "Test Gold Token",
    "tGLD",
    "Precious Metals",
    false,
    [] // empty liquidity sources for now
  );
  const receipt = await tx.wait();
  console.log(`✅ Test asset "tGLD" registered! Tx Hash: ${receipt?.hash}`);
  console.log(`   Token Address: ${mockTokenAddress}`);
}
main().catch(console.error);
