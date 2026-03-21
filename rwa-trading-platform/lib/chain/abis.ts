export const TRADE_ROUTER_ABI = [
  'function executeTrade(address user, address tokenIn, address tokenOut, uint256 amountIn) external',
  'function feeBps() view returns (uint256)',
  'function treasury() view returns (address)',
  'event TradeExecuted(address indexed user, address indexed asset, uint256 amountIn, uint256 amountOut, uint256 fee)',
] as const;

export const ASSET_REGISTRY_ABI = [
  'function getAsset(address) view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources))',
  'function getAllAssets() view returns (tuple(address token, string name, string symbol, string category, bool permissioned, address[] liquiditySources)[])',
  'function isRegistered(address) view returns (bool)',
] as const;

export const LEGITIMACY_MODULE_ABI = [
  'function getLegitimacyScore(address) view returns (tuple(uint256 score, string riskLevel, uint256 lastUpdated))',
  'function isTradePermitted(address) view returns (bool)',
] as const;

export const ERC20_ABI = [
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function balanceOf(address) view returns (uint256)',
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
  'function name() view returns (string)',
  'function transfer(address to, uint256 amount) returns (bool)',
] as const;
