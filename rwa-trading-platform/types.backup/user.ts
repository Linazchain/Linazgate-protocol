export interface UserProfile {
  id: string; name: string; email?: string; phone?: string; joinedAt: number;
}
export interface AppNotification {
  id: string;
  type: 'price_alert' | 'system' | 'transaction' | 'promo' | string; // string fallback for unknown types
  title: string;
  body: string;
  timestamp: number;
  read?: boolean;
  assetId?: string; // optional, only some notifications link to an asset
}