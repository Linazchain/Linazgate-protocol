'use client';
/**
 * Privy auth hook — wraps Privy SDK, writes to authStore.
 * Components use useAuthStore, never Privy directly.
 *
 * Phase 8: uncomment Privy imports once NEXT_PUBLIC_PRIVY_APP_ID is set.
 * Current: stub that simulates the auth flow.
 */
import { useAuthStore } from '@/store';
import type { AuthProvider } from '@/types/auth';

export function usePrivyAuth() {
  const { setSession, setLoading, setError, clearSession } = useAuthStore();

  const login = async (provider: AuthProvider, credential?: { email?: string; phone?: string }) => {
    setLoading(true);
    setError(null);
    try {
      // Phase 8: replace with real Privy login
      // const { login } = usePrivy();
      // await login({ loginMethods: [provider] });
      await new Promise(r => setTimeout(r, 800));

      setSession({
        userId:    `usr_${Date.now()}`,
        provider,
        email:     credential?.email,
        phone:     credential?.phone,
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

  const logout = async () => {
    setLoading(true);
    try {
      // Phase 8: await privy.logout();
      await new Promise(r => setTimeout(r, 300));
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  return { login, logout };
}
