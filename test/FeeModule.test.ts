import { expect } from "chai";
import { ethers } from "hardhat";
import { FeeModule } from "../typechain-types";

describe("FeeModule", function () {
  let feeModule: FeeModule;
  let treasury: string;

  beforeEach(async function () {
    const [deployer] = await ethers.getSigners();
    treasury = deployer.address;
    
    const FeeModuleFactory = await ethers.getContractFactory("FeeModule");
    feeModule = await FeeModuleFactory.deploy(treasury);
    await feeModule.waitForDeployment();
  });

  it("Should deploy with correct treasury", async function () {
    expect(await feeModule.treasury()).to.equal(treasury);
  });

  it("Should calculate fee correctly (0.05%)", async function () {
    const amount = ethers.parseEther("1.0"); // 1 ETH
    const expectedFee = (amount * 5n) / 10000n; // 0.05%
    expect(await feeModule.calculateFee(amount)).to.equal(expectedFee);
  });

  it("Should update fee rate", async function () {
    await expect(feeModule.updateFeeRate(10))
      .to.emit(feeModule, "FeeRateUpdated")
      .withArgs(5, 10);
    
    expect(await feeModule.protocolFeeBps()).to.equal(10);
  });

  it("Should not allow fee above 0.25%", async function () {
    await expect(feeModule.updateFeeRate(26))
      .to.be.revertedWith("Fee too high");
  });

  it("Should change treasury address", async function () {
    const [_, newTreasury] = await ethers.getSigners();
    await feeModule.setTreasury(newTreasury.address);
    expect(await feeModule.treasury()).to.equal(newTreasury.address);
  });
});
