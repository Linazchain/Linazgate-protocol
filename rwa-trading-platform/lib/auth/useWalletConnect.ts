'use client';
/**
 * WalletConnect hook — wraps WalletConnect modal, writes to authStore.
 *
 * Phase 8: replace stub with real WalletConnect + ethers.js sign-in.
 * Sign-in flow: connect wallet → sign message → verify signature → set session
 */
import { useAuthStore } from '@/store';

const SIGN_MESSAGE = (nonce: string) =>
  `Welcome to Linaz!\n\nSign this message to verify wallet ownership.\n\nNonce: ${nonce}\n\nThis request will not trigger a blockchain transaction.`;

export function useWalletConnect() {
  const { setSession, setWallet, setLoading, setError } = useAuthStore();

  const connect = async () => {
    setLoading(true);
    setError(null);
    try {
      // Phase 8:
      // 1. Open WalletConnect modal
      // const provider = new WalletConnectModalSign({ projectId, metadata });
      // await provider.connect({ chains: [1, 137, 42161] });
      // 2. Get address
      // const signer  = provider.getSigner();
      // const address = await signer.getAddress();
      // 3. Sign message (prove ownership)
      // const nonce   = await fetch('/api/auth/nonce').then(r => r.text());
      // const sig     = await signer.signMessage(SIGN_MESSAGE(nonce));
      // 4. Verify on server
      // await fetch('/api/auth/verify', { method:'POST', body: JSON.stringify({ address, sig, nonce }) });

      await new Promise(r => setTimeout(r, 1000));
      const mockAddress = `0x${Array.from({length:40},()=>Math.floor(Math.random()*16).toString(16)).join('')}`;

      const wallet = {
        address:    mockAddress,
        chainId:    1,
        chainName:  'Ethereum',
        provider:   'walletconnect' as const,
        isEmbedded: false,
      };

      setSession({
        userId:    `usr_${mockAddress.slice(2, 10)}`,
        provider:  'walletconnect',
        wallet,
        status:    'kyc_required',
        kycLevel:  1,
        createdAt: Date.now(),
      });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return { connect };
}
