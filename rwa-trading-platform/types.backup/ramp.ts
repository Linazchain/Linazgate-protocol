export type RampDirection = 'deposit'|'withdraw';
export type FiatCurrency  = 'USD'|'EUR'|'GBP'|'INR'|'AED';
export type RampProvider  = 'onramper'|'moonpay'|'ramp_network'|'transak'|'wire';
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
  provider: RampProvider; providerName: string; providerLogo: string;
  fiatAmount: number; fiatCurrency: FiatCurrency;
  cryptoAmount: number; cryptoSymbol: string;
  fee: number; feePct: number; rate: number; estimatedMins: number;
  paymentMethods: PaymentMethod[]; isBest: boolean;
}
export interface RampTransaction {
  id: string; provider: RampProvider; direction: RampDirection;
  fiatAmount: number; fiatCurrency: FiatCurrency;
  cryptoAmount: number; cryptoSymbol: string;
  status: 'pending'|'completed'|'failed'; createdAt: number;
}
