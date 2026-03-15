/**
 * User types — profile, settings, notifications.
 * Phase 8: map from auth provider (Privy / WalletConnect / custom).
 */

export type KycStatus   = 'unverified' | 'pending' | 'verified' | 'rejected';
export type Currency    = 'USD' | 'EUR' | 'GBP' | 'INR' | 'AED';
export type Language    = 'en' | 'ar' | 'hi' | 'fr' | 'de';

export interface UserPreferences {
  currency:          Currency;
  language:          Language;
  biometrics:        boolean;
  twoFactor:         boolean;
  priceAlerts:       boolean;
  tradeAlerts:       boolean;
  newsAlerts:        boolean;
  balancesVisible:   boolean;
}

export interface LinkedWallet {
  id:       string;
  label:    string;
  address:  string;
  type:     'evm' | 'solana' | 'bitcoin';
  isDefault: boolean;
}

export interface User {
  id:          string;
  name:        string;
  email:       string;
  avatar?:     string;
  kycStatus:   KycStatus;
  kycLevel:    0 | 1 | 2 | 3;    // 0=none, 1=email, 2=ID, 3=full
  joinedAt:    number;
  preferences: UserPreferences;
  wallets:     LinkedWallet[];
}

export type NotificationType = 'price_alert' | 'trade_fill' | 'news';

export interface AppNotification {
  id:        string;
  type:      NotificationType;
  title:     string;
  body:      string;
  assetId?:  string;
  symbol?:   string;
  read:      boolean;
  timestamp: number;
}
