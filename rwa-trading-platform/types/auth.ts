export type AuthProvider = 'privy_email'|'privy_google'|'privy_apple'|'privy_phone'|'walletconnect'|'injected';
export type AuthStatus   = 'unauthenticated'|'authenticating'|'authenticated'|'kyc_required'|'kyc_pending'|'kyc_verified'|'suspended';
export type KycLevel     = 0|1|2|3;
export interface ZkKycCredential {
  nullifier: string; commitment: string; proofHash: string;
  jurisdiction: string; kycLevel: KycLevel;
  issuedAt: number; expiresAt: number; isRevoked: boolean;
}
export interface WalletInfo {
  address: string; chainId: number; chainName: string;
  provider: AuthProvider; isEmbedded: boolean;
}
export interface AuthSession {
  userId: string; provider: AuthProvider;
  email?: string; phone?: string; wallet?: WalletInfo;
  status: AuthStatus; kycLevel: KycLevel;
  zkCredential?: ZkKycCredential; createdAt: number;
}
