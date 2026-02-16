// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FeeModule {
    address public treasury;
    uint256 public protocolFeeBps = 5; // 0.05% initially (5 basis points)
    
    event FeeCollected(address indexed token, uint256 amount, address indexed payer);
    event FeeRateUpdated(uint256 oldRate, uint256 newRate);
    
    constructor(address _treasury) {
        require(_treasury != address(0), "Invalid treasury address");
        treasury = _treasury;
    }
    
    function calculateFee(uint256 amount) public view returns (uint256) {
        return (amount * protocolFeeBps) / 10000;
    }
    
    function collectFee(address token, uint256 amount) public returns (uint256) {
        uint256 fee = calculateFee(amount);
        if (fee > 0) {
            emit FeeCollected(token, fee, msg.sender);
        }
        return fee;
    }
    
    function updateFeeRate(uint256 newFeeBps) public {
        require(newFeeBps <= 25, "Fee too high"); // Max 0.25%
        uint256 oldRate = protocolFeeBps;
        protocolFeeBps = newFeeBps;
        emit FeeRateUpdated(oldRate, newFeeBps);
    }
    
    function setTreasury(address newTreasury) public {
        require(newTreasury != address(0), "Invalid treasury address");
        treasury = newTreasury;
    }
}
