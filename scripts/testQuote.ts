import { ethers } from "hardhat";
async function main() {
  const [deployer] = await ethers.getSigners();
  const tradeRouter = await ethers.getContractAt("TradeRouter", "0xAee344c100C418c6C65E312dE42ea7105713Ac78");
  const mockTokenAddress = deployer.address;
  const amountIn = ethers.parseEther("10.0");
  try {
    const quote = await tradeRouter.getTradeQuote(
      "0x0000000000000000000000000000000000000000", // Using zero address as 'tokenIn' for simplicity
      mockTokenAddress, // Our registered test token as 'tokenOut'
      amountIn
    );
    console.log(`✅ Trade Quote Successful for 10 mock tokens:`);
    console.log(`   Amount Out: ${ethers.formatEther(quote.amountOut)}`);
    console.log(`   Fee (0.05%): ${ethers.formatEther(quote.fee)}`);
    console.log(`   Legitimacy Score: ${quote.legitimacyScore}`);
  } catch (error) {
    console.error("❌ Failed to get quote. Ensure asset is registered and has a score.");
  }
}
main().catch(console.error);
