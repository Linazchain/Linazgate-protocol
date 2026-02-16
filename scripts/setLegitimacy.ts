import { ethers } from "hardhat";
async function main() {
  const [deployer] = await ethers.getSigners();
  const legitimacyModule = await ethers.getContractAt("LegitimacyModule", "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73");
  // Score the asset we just registered
  const mockTokenAddress = deployer.address;
  const tx = await legitimacyModule.setLegitimacyScore(mockTokenAddress, 85); // 85 = LOW risk
  const receipt = await tx.wait();
  console.log(`✅ Legitimacy score of 85 set for token. Tx Hash: ${receipt?.hash}`);
}
main().catch(console.error);
