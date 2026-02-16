import { expect } from "chai";
import { ethers } from "hardhat";
import { LegitimacyModule } from "../typechain-types";

describe("LegitimacyModule", function () {
  let legitimacyModule: LegitimacyModule;

  beforeEach(async function () {
    const LegitimacyModuleFactory = await ethers.getContractFactory("LegitimacyModule");
    legitimacyModule = await LegitimacyModuleFactory.deploy();
    await legitimacyModule.waitForDeployment();
  });

  it("Should deploy successfully", async function () {
    expect(await legitimacyModule.getAddress()).to.be.properAddress;
  });

  it("Should set and get legitimacy score", async function () {
    const testAsset = ethers.Wallet.createRandom().address;
    await legitimacyModule.setLegitimacyScore(testAsset, 85);
    
    const score = await legitimacyModule.getLegitimacyScore(testAsset);
    expect(score.score).to.equal(85);
    expect(score.riskLevel).to.equal("LOW");
    expect(score.lastUpdated).to.be.gt(0);
  });

  it("Should determine correct risk levels", async function () {
    const testAsset = ethers.Wallet.createRandom().address;
    
    await legitimacyModule.setLegitimacyScore(testAsset, 90);
    let score = await legitimacyModule.getLegitimacyScore(testAsset);
    expect(score.riskLevel).to.equal("LOW");

    await legitimacyModule.setLegitimacyScore(testAsset, 70);
    score = await legitimacyModule.getLegitimacyScore(testAsset);
    expect(score.riskLevel).to.equal("MEDIUM");

    await legitimacyModule.setLegitimacyScore(testAsset, 50);
    score = await legitimacyModule.getLegitimacyScore(testAsset);
    expect(score.riskLevel).to.equal("HIGH");
  });

  it("Should get multiple scores", async function () {
    const assets = [
      ethers.Wallet.createRandom().address,
      ethers.Wallet.createRandom().address,
    ];

    await legitimacyModule.setLegitimacyScore(assets[0], 80);
    await legitimacyModule.setLegitimacyScore(assets[1], 60);

    const scores = await legitimacyModule.getMultipleScores(assets);
    expect(scores[0].score).to.equal(80);
    expect(scores[1].score).to.equal(60);
  });
});
