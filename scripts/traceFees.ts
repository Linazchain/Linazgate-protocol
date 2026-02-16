import { ethers } from "hardhat";

async function main() {
  const FEE_MODULE_ADDR = "0xC37E83C053Cb35e725E84037E030AB0804108798";
  const USDC_ADDR = "0xea64c81912bDCE6396FAAD1C9dC2B0ED332E22a2";

  const feeModule = await ethers.getContractAt("FeeModule", FEE_MODULE_ADDR);
  const usdc = await ethers.getContractAt("IERC20", USDC_ADDR);

  const treasuryWallet = await feeModule.treasury();
  const feeBps = await feeModule.protocolFeeBps();
  
  console.log(`📊 Fee Configuration:`);
  console.log(`   Fee Module: ${FEE_MODULE_ADDR}`);
  console.log(`   Destination Treasury Wallet: ${treasuryWallet}`);
  console.log(`   Fee Rate: ${Number(feeBps) / 100}% (${feeBps} bps)`);

  const walletBalance = await usdc.balanceOf(treasuryWallet);
  const moduleBalance = await usdc.balanceOf(FEE_MODULE_ADDR);

  console.log("\n💰 BALANCE CHECK:");
  console.log(`   USDC in FeeModule Contract: ${ethers.formatUnits(moduleBalance, 6)}`);
  console.log(`   USDC in Treasury Wallet: ${ethers.formatUnits(walletBalance, 6)}`);
}

main().catch(console.error);
