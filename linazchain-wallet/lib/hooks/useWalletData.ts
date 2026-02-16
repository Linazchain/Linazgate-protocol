"use client"
import { useAccount, useBalance } from 'wagmi';
import { USDC_TOKEN } from '@/lib/contracts';

export function useWalletData() {
  const { address, isConnected } = useAccount();
  
  // In production, we would use useReadContracts to batch fetch all RWA balances
  const { data: usdcBalance } = useBalance({
    address,
    token: USDC_TOKEN as `0x${string}`,
  });

  const assets = [
    { 
      name: 'USD Coin', 
      symbol: 'USDC', 
      balance: usdcBalance?.formatted || '0.00', 
      value: usdcBalance?.formatted || '0.00',
      change: '0.00%',
      color: 'bg-blue-500'
    },
    { 
      name: 'Manhattan RE', 
      symbol: 'LPRE', 
      balance: '1.25', 
      value: '1,505.00',
      change: '+0.12%',
      color: 'bg-amber-500'
    },
    { 
      name: 'Gold Standard', 
      symbol: 'PAXG', 
      balance: '0.50', 
      value: '1,021.05',
      change: '-0.04%',
      color: 'bg-yellow-600'
    }
  ];

  const totalValue = assets.reduce((acc, curr) => acc + parseFloat(curr.value.replace(/,/g, '')), 0);

  return { address, isConnected, assets, totalValue };
}
