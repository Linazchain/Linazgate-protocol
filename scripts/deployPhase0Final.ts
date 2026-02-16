import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  const USDC_ADDR = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2"; // Your deployed USDC

  // Deploy MockPAXG
  const MockPAXG = await ethers.getContractFactory("MockPAXG");
  const paxg = await MockPAXG.deploy();
  await paxg.waitForDeployment();
  const paxgAddr = await paxg.getAddress();
  console.log("MockPAXG deployed to:", paxgAddr);

  // Deploy MockPool
  const MockPool = await ethers.getContractFactory("MockPool");
  const pool = await MockPool.deploy(USDC_ADDR, paxgAddr);
  await pool.waitForDeployment();
  const poolAddr = await pool.getAddress();
  console.log("MockPool deployed to:", poolAddr);

  // Seed Pool with PAXG
  await paxg.transfer(poolAddr, ethers.parseUnits("500", 18));
  console.log("Seeded pool with 500 mPAXG");
}
main().catch(console.error);
