import { expect } from "chai";
import { ethers } from "hardhat";
import { AssetRegistry } from "../typechain-types";

describe("AssetRegistry", function () {
  let assetRegistry: AssetRegistry;

  beforeEach(async function () {
    const AssetRegistryFactory = await ethers.getContractFactory("AssetRegistry");
    assetRegistry = await AssetRegistryFactory.deploy();
    await assetRegistry.waitForDeployment();
  });

  it("Should deploy successfully", async function () {
    expect(await assetRegistry.getAddress()).to.be.properAddress;
  });

  it("Should register a new asset", async function () {
    const [owner] = await ethers.getSigners();
    // Create a valid non-zero address for testing
    const testToken = ethers.Wallet.createRandom().address;
    const liquiditySources = [owner.address];
    
    await expect(
      assetRegistry.registerAsset(
        testToken,
        "Test Gold",
        "TGOLD",
        "Precious Metals",
        false,
        liquiditySources
      )
    ).to.emit(assetRegistry, "AssetRegistered");
    
    const asset = await assetRegistry.getAsset(testToken);
    expect(asset.name).to.equal("Test Gold");
    expect(asset.symbol).to.equal("TGOLD");
    expect(asset.category).to.equal("Precious Metals");
    expect(asset.permissioned).to.equal(false);
  });

  it("Should not allow duplicate registration", async function () {
    const [owner] = await ethers.getSigners();
    const testToken = ethers.Wallet.createRandom().address;
    const liquiditySources: string[] = [];
    
    await assetRegistry.registerAsset(
      testToken,
      "Test Asset",
      "TASSET",
      "Test",
      false,
      liquiditySources
    );
    
    await expect(
      assetRegistry.registerAsset(
        testToken,
        "Duplicate",
        "DUP",
        "Test",
        false,
        liquiditySources
      )
    ).to.be.revertedWith("Asset already registered");
  });

  it("Should return all registered assets", async function () {
    const [owner] = await ethers.getSigners();
    const liquiditySources = [owner.address];
    
    const token1 = ethers.Wallet.createRandom().address;
    const token2 = ethers.Wallet.createRandom().address;
    
    await assetRegistry.registerAsset(
      token1,
      "Asset1",
      "A1",
      "Category1",
      false,
      liquiditySources
    );
    
    await assetRegistry.registerAsset(
      token2,
      "Asset2",
      "A2",
      "Category2",
      true,
      liquiditySources
    );
    
    const allAssets = await assetRegistry.getAllAssets();
    expect(allAssets.length).to.equal(2);
    expect(allAssets[0].name).to.equal("Asset1");
    expect(allAssets[1].name).to.equal("Asset2");
  });
});
