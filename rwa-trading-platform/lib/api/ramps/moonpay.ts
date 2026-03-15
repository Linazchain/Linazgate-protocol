/**
 * MoonPay — premium UX, global, 160+ countries.
 * Docs: https://dev.moonpay.com
 * Phase 8: replace with real MoonPay SDK.
 */
import type { RampProviderAdapter } from './types';
import type { RampQuote } from '@/types/ramp';

export const moonpay: RampProviderAdapter = {
  id:      'moonpay',
  name:    'MoonPay',
  logo:    '/ramp-logos/moonpay.svg',
  minUsd:  20,
  maxUsd:  150000,
  regions: ['global'],

  getQuote: async ({ direction, fiatAmount, fiatCurrency, cryptoSymbol }) => {
    await new Promise(r => setTimeout(r, 350));
    const feePct    = direction === 'deposit' ? 3.5 : 2.0;
    const rate      = cryptoSymbol === 'BTC' ? 67842 : cryptoSymbol === 'ETH' ? 3541 : 1;
    const fee       = fiatAmount * (feePct / 100);
    const networkFee = 1.99;
    const net       = fiatAmount - fee - networkFee;
    return {
      provider: 'moonpay', direction,
      fiatAmount, fiatCurrency,
      cryptoAmount: net / rate,
      cryptoSymbol, rate,
      fee, feePct, networkFee,
      totalCost: fiatAmount,
      estimatedMins: 3,
      paymentMethods: ['card', 'apple_pay', 'google_pay', 'sepa'],
    } as RampQuote;
  },

  openWidget: (quote) => {
    console.log('[MoonPay] Opening widget for', quote);
  },
};
