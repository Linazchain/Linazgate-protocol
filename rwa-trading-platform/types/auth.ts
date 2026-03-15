/**
 * Auth types — session, wallet, zk KYC credential.
 *
 * zk KYC design:
 *   User completes KYC once with a trusted provider (Sumsub/Onfido).
 *   Provider issues a zk proof — a cryptographic commitment that proves:
 *     "This user passed KYC in jurisdiction X, is not sanctioned,
 *      is over 18" — without revealing name, DOB, or document number.
 *   Linaz stores only the proof + nullifier. Zero PII on our servers.
 *   On-chain verification in Phase 8C via zk verifier contract.
 */

export type AuthProvider =
  | 'privy_email'
  | 'privy_google'
  | 'privy_apple'
  | 'privy_phone'
  | 'walletconnect'
  | 'injected';       // MetaMask, Rabby etc

export type AuthStatus =
  | 'unauthenticated'
  | 'authenticating'
  | 'authenticated'
  | 'kyc_required'
  | 'kyc_pending'
  | 'kyc_verified'
  | 'suspended';

export type KycLevel = 0 | 1 | 2 | 3;
// 0 = none
// 1 = email verified (view only, no trading)
// 2 = ID verified  (trading up to $10K/day)
// 3 = full KYC     (unlimited, institutional)

export interface ZkKycCredential {
  nullifier:      string;   // unique hash — links proof to user without revealing identity
  commitment:     string;   // on-chain commitment hash
  proofHash:      string;   // zk proof hash
  jurisdiction:   string;   // ISO country where KYC was performed
  kycLevel:       KycLevel;
  issuedAt:       number;
  expiresAt:      number;
  isRevoked:      boolean;
}

export interface WalletInfo {
  address:        string;
  chainId:        number;
  chainName:      string;
  provider:       AuthProvider;
  isEmbedded:     boolean;   // true = Privy embedded wallet
}

export interface AuthSession {
  userId:         string;
  provider:       AuthProvider;
  email?:         string;
  phone?:         string;
  wallet?:        WalletInfo;
  status:         AuthStatus;
  kycLevel:       KycLevel;
  zkCredential?:  ZkKycCredential;
  accessToken?:   string;
  refreshToken?:  string;
  expiresAt?:     number;
  createdAt:      number;
}
