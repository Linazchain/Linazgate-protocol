"use client"
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { RWA_ROUTER, ROUTER_ABI, USDC_TOKEN } from '@/lib/contracts';
import { parseUnits } from 'viem';

export function useSwapRWA() {
  const { writeContract, data: hash, isPending: isSubmitting, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const executeSwap = async (assetAddress: string, amount: string, side: 'BUY' | 'SELL') => {
    const tokenIn = side === 'BUY' ? USDC_TOKEN : assetAddress;
    const tokenOut = side === 'BUY' ? assetAddress : USDC_TOKEN;
    const parsedAmount = parseUnits(amount, 18); // Adjust decimals based on token

    writeContract({
      address: RWA_ROUTER as `0x${string}`,
      abi: ROUTER_ABI,
      functionName: 'executeTrade',
      args: [
        "0x0000000000000000000000000000000000000000", // User address (handled by msg.sender in contract)
        tokenIn as `0x${string}`,
        tokenOut as `0x${string}`,
        parsedAmount
      ],
    });
  };

  return { executeSwap, isSubmitting, isConfirming, isSuccess, hash, error };
}
