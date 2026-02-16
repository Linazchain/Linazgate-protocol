// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AssetRegistry {
    struct Asset {
        address token;
        string name;
        string symbol;
        string category;
        bool permissioned;
        address[] liquiditySources;
    }

    mapping(address => Asset) public assets;
    address[] public assetList;

    event AssetRegistered(address indexed token, string name, string symbol, string category);

    function registerAsset(
        address _token,
        string memory _name,
        string memory _symbol,
        string memory _category,
        bool _permissioned,
        address[] memory _liquiditySources
    ) public {
        require(_token != address(0), "Invalid token address");
        require(assets[_token].token == address(0), "Asset already registered");

        Asset storage newAsset = assets[_token];
        newAsset.token = _token;
        newAsset.name = _name;
        newAsset.symbol = _symbol;
        newAsset.category = _category;
        newAsset.permissioned = _permissioned;

        for (uint i = 0; i < _liquiditySources.length; i++) {
            newAsset.liquiditySources.push(_liquiditySources[i]);
        }

        assetList.push(_token);
        emit AssetRegistered(_token, _name, _symbol, _category);
    }

    function getAsset(address _token) public view returns (Asset memory) {
        return assets[_token];
    }

    function getAllAssets() public view returns (Asset[] memory) {
        Asset[] memory allAssets = new Asset[](assetList.length);
        for (uint i = 0; i < assetList.length; i++) {
            allAssets[i] = assets[assetList[i]];
        }
        return allAssets;
    }

    function isRegistered(address _token) public view returns (bool) {
        return assets[_token].token != address(0);
    }
}
