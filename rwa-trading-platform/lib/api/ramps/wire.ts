/**
 * Wire transfer — institutional, large deposits >$10K.
 * Phase 8: integrate with licensed payment institution API.
 * Shows bank details + reference code for manual wire.
 */
import type { RampProviderAdapter } from './types';
import type { RampQuote } from '@/types/ramp';

export const wire: RampProviderAdapter = {
  id:      'wire',
  name:    'Bank Wire',
  logo:    '/ramp-logos/wire.svg',
  minUsd:  10000,
  maxUsd:  10000000,
  regions: ['global'],

  getQuote: async ({ direction, fiatAmount, fiatCurrency, cryptoSymbol }) => {
    await new Promise(r => setTimeout(r, 200));
    const rate = cryptoSymbol === 'BTC' ? 67842 : cryptoSymbol === 'ETH' ? 3541 : 1;
    const fee  = 25;  // flat wire fee
    return {
      provider: 'wire', direction,
      fiatAmount, fiatCurrency,
      cryptoAmount: (fiatAmount - fee) / rate,
      cryptoSymbol, rate,
      fee, feePct: 0, networkFee: 0,
      totalCost: fiatAmount,
      estimatedMins: 1440,   // 1 business day
      paymentMethods: ['wire'],
    } as RampQuote;
  },

  openWidget: (quote) => {
    console.log('[Wire] Showing bank details for', quote);
  },
};
