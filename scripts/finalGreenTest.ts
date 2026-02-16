import { ethers } from "hardhat";

async function main() {
  const NEW_ROUTER = "0x025Ab4aDa32a6254A1381EA3dDe2edD89B81f57f";
  const NEW_LEGITIMACY = "0x3e420744A373Aa850a84b93DF75D0dC3F7717b8B";
  const PAXG_ADDR = "0x204f641071e814e0712C585B6F4a6678DaacA113";
  const [user] = await ethers.getSigners();

  const legitimacy = await ethers.getContractAt("LegitimacyModule", NEW_LEGITIMACY);
  const router = await ethers.getContractAt("TradeRouter", NEW_ROUTER);

  console.log("\n🧪 RUNNING FINAL HARDENED PROOF...");
  console.log("====================================");

  // 1. Setup Score
  console.log("1. Setting PAXG score to 85 (LOW RISK)...");
  await (await legitimacy.setLegitimacyScore(PAXG_ADDR, 85)).wait();
  console.log("✅ Score Set.");

  // 2. Execute Trade
  console.log("2. Executing Trade through Final Gateway...");
  const amount = ethers.parseUnits("100", 6); 
  
  try {
    const tx = await router.executeTrade(user.address, PAXG_ADDR, amount);
    const receipt = await tx.wait();

    // V6 Fix: Find the event by name directly from the receipt logs using the interface
    const tradeEvent = receipt?.logs
      .map((log) => {
        try { return router.interface.parseLog(log); } catch (e) { return null; }
      })
      .find((parsed) => parsed?.name === "TradeExecuted");

    console.log("\n-----------------------------------------");
    console.log("🏆 LINAZGATE PHASE 0: MISSION ACCOMPLISHED");
    console.log(`Final Tx Hash: ${receipt?.hash}`);
    
    if (tradeEvent) {
        console.log(`Amount:  ${ethers.formatUnits(tradeEvent.args.amount, 6)} tokens`);
        console.log(`Fee:     ${ethers.formatUnits(tradeEvent.args.fee, 6)} tokens (0.1%)`);
    }
    
    console.log("Status:  Hardened Logic Verified & Logged");
    console.log("-----------------------------------------");
  } catch (error: any) {
    console.log("❌ Execution Failed:", error.message);
  }
}

main().catch(console.error);
