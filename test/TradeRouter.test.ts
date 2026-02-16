import { expect } from "chai";
import { ethers } from "hardhat";
import { TradeRouter, AssetRegistry, FeeModule, LegitimacyModule } from "../typechain-types";

describe("TradeRouter", function () {
  let tradeRouter: TradeRouter;
  let assetRegistry: AssetRegistry;
  let feeModule: FeeModule;
  let legitimacyModule: LegitimacyModule;
  let treasury: string;

  beforeEach(async function () {
    const [deployer] = await ethers.getSigners();
    treasury = deployer.address;

    // Deploy all modules
    const AssetRegistryFactory = await ethers.getContractFactory("AssetRegistry");
    assetRegistry = await AssetRegistryFactory.deploy();
    await assetRegistry.waitForDeployment();

    const FeeModuleFactory = await ethers.getContractFactory("FeeModule");
    feeModule = await FeeModuleFactory.deploy(treasury);
    await feeModule.waitForDeployment();

    const LegitimacyModuleFactory = await ethers.getContractFactory("LegitimacyModule");
    legitimacyModule = await LegitimacyModuleFactory.deploy();
    await legitimacyModule.waitForDeployment();

    // Deploy TradeRouter with module addresses
    const TradeRouterFactory = await ethers.getContractFactory("TradeRouter");
    tradeRouter = await TradeRouterFactory.deploy(
      await assetRegistry.getAddress(),
      await feeModule.getAddress(),
      await legitimacyModule.getAddress()
    );
    await tradeRouter.waitForDeployment();
  });

  it("Should deploy with correct module addresses", async function () {
    expect(await tradeRouter.assetRegistry()).to.equal(await assetRegistry.getAddress());
    expect(await tradeRouter.feeModule()).to.equal(await feeModule.getAddress());
    expect(await tradeRouter.legitimacyModule()).to.equal(await legitimacyModule.getAddress());
  });

  it("Should execute a trade with fee calculation", async function () {
    const [user] = await ethers.getSigners();
    const testToken = ethers.Wallet.createRandom().address;
    const liquiditySources: string[] = [];

    // Register asset
    await assetRegistry.registerAsset(
      testToken,
      "Test Token",
      "TTK",
      "Test",
      false,
      liquiditySources
    );

    // Set legitimacy score
    await legitimacyModule.setLegitimacyScore(testToken, 90);

    const amountIn = ethers.parseEther("10.0");
    const quote = await tradeRouter.getTradeQuote(
      user.address,
      testToken,
      amountIn
    );

    // Verify quote
    expect(quote.fee).to.equal((amountIn * 5n) / 10000n); // 0.05% fee
    expect(quote.amountOut).to.equal(amountIn - quote.fee);
    expect(quote.legitimacyScore).to.equal(90);
  });

  it("Should not trade unregistered asset", async function () {
    const [user] = await ethers.getSigners();
    const unregisteredToken = ethers.Wallet.createRandom().address;

    await expect(
      tradeRouter.executeTrade(
        user.address,
        unregisteredToken,
        ethers.parseEther("1.0")
      )
    ).to.be.revertedWith("Token not registered");
  });

  it("Should not trade asset without legitimacy score", async function () {
    const [user] = await ethers.getSigners();
    const testToken = ethers.Wallet.createRandom().address;
    const liquiditySources: string[] = [];

    await assetRegistry.registerAsset(
      testToken,
      "Test Token",
      "TTK",
      "Test",
      false,
      liquiditySources
    );

    await expect(
      tradeRouter.executeTrade(
        user.address,
        testToken,
        ethers.parseEther("1.0")
      )
    ).to.be.revertedWith("Asset has no legitimacy score");
  });
});
