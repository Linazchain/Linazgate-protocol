// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract MockPool {
    address public tokenA;
    address public tokenB;

    constructor(address _tokenA, address _tokenB) {
        tokenA = _tokenA;
        tokenB = _tokenB;
    }

    // Simple 1:1 swap for testing Phase 0
    function swap(address to, bool, int256 amountSpecified, uint160, bytes calldata) external returns (int256, int256) {
        IERC20(tokenB).transfer(to, uint256(amountSpecified));
        return (amountSpecified, amountSpecified);
    }
}
