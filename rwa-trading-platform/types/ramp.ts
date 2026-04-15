/**
 * Ramp types — on/off ramp providers and transactions.
 *
 * Phase 8: each provider in lib/api/ramps/ implements RampProvider.
 * The router in lib/api/ramps/index.ts picks the best provider
 * based on user region, amount, and payment method.
 *
 * Components never import from lib/api/ramps directly —
 * they read from useRampStore which abstracts the provider layer.
 */

export type RampProvider =
  | 'onramper'      // aggregator — default
  | 'moonpay'       // premium UX, global
  | 'ramp_network'  // Europe low-fee
  | 'transak'       // Web3 native
  | 'binance_pay'   // Asia / Africa / ME
  | 'wire'          // institutional >$10K
  | 'yellow_card';  // Africa mobile money

export type RampDirection = 'deposit' | 'withdraw';
export type RampStatus    = 'idle' | 'pending' | 'processing' | 'completed' | 'failed';

export type FiatCurrency  = 'USD' | 'EUR' | 'GBP' | 'INR' | 'AED' | 'NGN' | 'KES';

export type PaymentMethod = 
  | 'card'
  | 'bank_transfer'
  | 'apple_pay'
  | 'google_pay'
  | 'binance_pay'
  | 'sepa'
  | 'open_banking'
  | 'upi'
  | 'mobile_money'
  | 'wire';

export interface RampQuote {
  provider: RampProvider;
  providerName?: string;
  providerLogo?: string;
  direction: RampDirection;
  fiatAmount: number;
  fiatCurrency: FiatCurrency;
  cryptoAmount: number;
  cryptoSymbol: string;
  rate: number;
  fee: number;
  feePct: number;
  estimatedMins: number;
  paymentMethods?: PaymentMethod[];   // optional — not always provided
  isBest?: boolean;
}

export interface RampTransaction {
  fee?: number;
  id: string;
  provider: RampProvider;
  direction: RampDirection;
  fiatAmount: number;
  fiatCurrency: FiatCurrency;
  cryptoAmount: number;
  cryptoSymbol: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: number;
  paymentMethod?: PaymentMethod;
}