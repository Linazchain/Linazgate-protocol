/**
 * Auth store — session, wallet, zk KYC credential.
 * Single source of truth for all auth state.
 * Components never call Privy/WalletConnect directly — they read from here.
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthSession, AuthStatus, WalletInfo, ZkKycCredential, KycLevel } from '@/types/auth';

interface AuthState {
  session:      AuthSession | null;
  isLoading:    boolean;
  error:        string | null;

  // Derived
  isAuthenticated: () => boolean;
  isKycVerified:   () => boolean;
  kycLevel:        () => KycLevel;
  walletAddress:   () => string | null;

  // Actions — called by auth provider hooks
  setSession:      (session: AuthSession) => void;
  setStatus:       (status: AuthStatus) => void;
  setWallet:       (wallet: WalletInfo) => void;
  setZkCredential: (cred: ZkKycCredential) => void;
  setLoading:      (loading: boolean) => void;
  setError:        (error: string | null) => void;
  clearSession:    () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      session:   null,
      isLoading: false,
      error:     null,

      isAuthenticated: () => {
        const s = get().session;
        return !!s && ['authenticated', 'kyc_required', 'kyc_pending', 'kyc_verified'].includes(s.status);
      },

      isKycVerified: () => {
        const s = get().session;
        return !!s && s.kycLevel >= 2;
      },

      kycLevel: () => get().session?.kycLevel ?? 0,

      walletAddress: () => get().session?.wallet?.address ?? null,

      setSession: (session) => set({ session, error: null }),

      setStatus: (status) =>
        set(s => ({ session: s.session ? { ...s.session, status } : null })),

      setWallet: (wallet) =>
        set(s => ({ session: s.session ? { ...s.session, wallet } : null })),

      setZkCredential: (zkCredential) =>
        set(s => ({
          session: s.session
            ? { ...s.session, zkCredential, kycLevel: zkCredential.kycLevel, status: 'kyc_verified' }
            : null,
        })),

      setLoading: (isLoading) => set({ isLoading }),
      setError:   (error)     => set({ error }),
      clearSession: ()        => set({ session: null, error: null }),
    }),
    {
      name:    'linaz-auth',
      // Only persist non-sensitive fields
      partialize: (s) => ({
        session: s.session ? {
          userId:    s.session.userId,
          provider:  s.session.provider,
          status:    s.session.status,
          kycLevel:  s.session.kycLevel,
          wallet:    s.session.wallet,
          // Never persist tokens or zk credentials in localStorage
        } : null,
      }),
    }
  )
);
