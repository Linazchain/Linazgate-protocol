// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./AssetRegistry.sol";
import "./LegitimacyModule.sol";
import "./ILiquidityAdapter.sol";

contract TradeRouter {
    AssetRegistry public assetRegistry;
    LegitimacyModule public legitimacyModule;
    ILiquidityAdapter public adapter;

    uint256 public feeBps = 10; // 0.1%
    address public treasury;

    event TradeExecuted(address indexed user, address indexed asset, uint256 amountIn, uint256 amountOut, uint256 fee);

    constructor(address _registry, address _legitimacy, address _treasury, address _adapter) {
        assetRegistry = AssetRegistry(_registry);
        legitimacyModule = LegitimacyModule(_legitimacy);
        treasury = _treasury;
        adapter = ILiquidityAdapter(_adapter);
    }

    function executeTrade(address _user, address _tokenIn, address _tokenOut, uint256 _amountIn) external {
        require(assetRegistry.isRegistered(_tokenOut), "RWA not registered");
        require(legitimacyModule.isTradePermitted(_tokenOut), "LinazGate: HIGH RISK");

        uint256 price = adapter.getPrice(_tokenOut);
        uint256 amountOut = adapter.swap(_user, _tokenIn, _tokenOut, _amountIn);
        uint256 fee = (_amountIn * feeBps) / 10000;

        emit TradeExecuted(_user, _tokenOut, _amountIn, amountOut, fee);
    }
}
