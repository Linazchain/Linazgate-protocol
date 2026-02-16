import { ethers } from "hardhat";
async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);
  const MockUSDC = await ethers.getContractFactory("MockUSDC");
  const mockUSDC = await MockUSDC.deploy();
  await mockUSDC.waitForDeployment();
  console.log("MockUSDC deployed to:", await mockUSDC.getAddress());
  // Mint to yourself
  const mintTx = await mockUSDC.mint(deployer.address, ethers.parseUnits("10000", 6));
  await mintTx.wait();
  console.log("Minted 10,000 mock USDC to deployer.");
}
main().catch(console.error);
