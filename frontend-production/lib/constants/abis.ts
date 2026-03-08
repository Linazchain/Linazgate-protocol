export const TRADE_ROUTER_ABI = [
  'function executeTrade(address user, address tokenIn, address tokenOut, uint256 amountIn) external',
  'function feeBps() view returns (uint256)',
  'function treasury() view returns (address)',
];

export const ASSET_REGISTRY_ABI = [
  'function getAsset(address) view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources))',
  'function getAllAssets() view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources)[])',
  'function isRegistered(address) view returns (bool)',
];

export const LEGITIMACY_MODULE_ABI = [
  'function getLegitimacyScore(address) view returns (tuple(uint256 score, string riskLevel, uint256 lastUpdated))',
  'function isTradePermitted(address) view returns (bool)',
];

export const ERC20_ABI = [
  'function approve(address spender, uint256 amount) returns (bool)',
  'function balanceOf(address) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
];
