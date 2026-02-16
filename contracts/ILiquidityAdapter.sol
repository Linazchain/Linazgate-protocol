// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface ILiquidityAdapter {
    function getPrice(address token) external view returns (uint256);
    function swap(address user, address tokenIn, address tokenOut, uint256 amountIn) external returns (uint256 amountOut);
}
