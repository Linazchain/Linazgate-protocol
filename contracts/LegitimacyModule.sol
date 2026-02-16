// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LegitimacyModule {
    struct Score {
        uint256 score;
        string riskLevel;
        uint256 lastUpdated;
    }

    mapping(address => Score) public scores;
    uint256 public minThreshold = 40;

    event LegitimacyChecked(address indexed asset, uint256 score, bool permitted);
    event ScoreUpdated(address indexed asset, uint256 score, string riskLevel);

    function setLegitimacyScore(address _asset, uint256 _score) public {
        string memory risk = "HIGH";
        if (_score >= 80) risk = "LOW";
        else if (_score >= 60) risk = "MEDIUM";

        scores[_asset] = Score({
            score: _score,
            riskLevel: risk,
            lastUpdated: block.timestamp
        });

        emit ScoreUpdated(_asset, _score, risk);
    }

    // ✅ PURE DECISION FUNCTION
    function isTradePermitted(address _asset) public view returns (bool) {
        return (
            scores[_asset].lastUpdated > 0 &&
            scores[_asset].score >= minThreshold
        );
    }

    // ✅ OPTIONAL EVENT EMITTER (CALLED BY ROUTER IF NEEDED)
    function emitLegitimacyCheck(address _asset) external {
        bool permitted = isTradePermitted(_asset);
        emit LegitimacyChecked(_asset, scores[_asset].score, permitted);
    }

    function getLegitimacyScore(address _asset) public view returns (Score memory) {
        return scores[_asset];
    }
}
