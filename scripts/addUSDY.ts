import { ethers } from "hardhat";

async function main() {
  const REGISTRY = "0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD";
  const LEGITIMACY = "0x4F8Dc9126923354216eCE25cB778bF7E27f19f73";
  const USDC = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2";

  // 1. Deploy Mock USDY
  const MockToken = await ethers.getContractFactory("MockUSDC"); // Re-use the mock logic
  const usdy = await MockToken.deploy();
  await usdy.waitForDeployment();
  const usdyAddr = await usdy.getAddress();
  
  // 2. Deploy Mock Pool for USDY/USDC
  const MockPool = await ethers.getContractFactory("MockPool");
  const pool = await MockPool.deploy(USDC, usdyAddr);
  await pool.waitForDeployment();
  const poolAddr = await pool.getAddress();

  // 3. Register and Score
  const registry = await ethers.getContractAt("AssetRegistry", REGISTRY);
  const legitimacy = await ethers.getContractAt("LegitimacyModule", LEGITIMACY);

  console.log(`Registering USDY (T-Bills) at ${usdyAddr}...`);
  await (await registry.registerAsset(usdyAddr, "Ondo USDY", "USDY", "Government Bonds", false, [poolAddr])).wait();
  await (await legitimacy.setLegitimacyScore(usdyAddr, 99)).wait();

  console.log("✅ USDY integrated as a 'Government Bond' asset.");
  console.log("--- LINAZGATE PORTFOLIO: [PAXG, USDY] ---");
}

main().catch(console.error);
