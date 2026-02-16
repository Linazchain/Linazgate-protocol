export const RWA_ROUTER = "0x204f641071e814e0712C585B6F4a6678DaacA113";
export const USDC_TOKEN = "0x41E94Eb019C0762f9Bfcf9Fb1E58725BfB0e7582";
export const ASSET_REGISTRY = "0x5140fF89E5dB4083d09a067B93652E2789146B4E";

export const ROUTER_ABI = [
  "function executeTrade(address user, address tokenIn, address tokenOut, uint256 amount) external",
  "function getPrice(address token) external view returns (uint256)"
] as const;
