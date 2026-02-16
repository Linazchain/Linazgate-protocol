// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "./ILiquidityAdapter.sol";

contract MockUniversalAdapter is ILiquidityAdapter {
    // Mapping token address to price (6 decimals for USDC parity)
    mapping(address => uint256) public assetPrices;

    constructor() {
        // Initial Mock Prices
        // USDY (T-Bill): $1.00
        assetPrices[0x185fcDd05F02d92305818221a2abCA23e8779A6c] = 1 * 10**6;
        // PAXG (Gold): $2000.00
        assetPrices[0x204f641071e814e0712C585B6F4a6678DaacA113] = 2000 * 10**6;
        // SLVR (Silver): $25.00
        assetPrices[0x742d35Cc6634C0532925a3b844Bc454e4438f44e] = 25 * 10**6;
    }

    function setPrice(address token, uint256 price) external {
        assetPrices[token] = price;
    }

    function getPrice(address token) external view override returns (uint256) {
        uint256 price = assetPrices[token];
        require(price > 0, "Oracle: Price not set for asset");
        return price;
    }

    function swap(address, address, address tokenOut, uint256 amountIn) external view override returns (uint256) {
        uint256 price = assetPrices[tokenOut];
        require(price > 0, "Liquidity: No pool for asset");
        
        // Return amount in 18 decimals (standard for RWAs)
        return (amountIn * 10**18) / price; 
    }
}
