/**
 * Transak — Web3 native users, DeFi wallets.
 * Docs: https://docs.transak.com
 * Phase 8: replace with real Transak SDK.
 */
import type { RampProviderAdapter } from './types';
import type { RampQuote } from '@/types/ramp';

export const transak: RampProviderAdapter = {
  id:      'transak',
  name:    'Transak',
  logo:    '/ramp-logos/transak.svg',
  minUsd:  10,
  maxUsd:  10000,
  regions: ['global'],

  getQuote: async ({ direction, fiatAmount, fiatCurrency, cryptoSymbol }) => {
    await new Promise(r => setTimeout(r, 380));
    const feePct    = 1.0;
    const rate      = cryptoSymbol === 'BTC' ? 67842 : cryptoSymbol === 'ETH' ? 3541 : 1;
    const fee       = fiatAmount * (feePct / 100) + 0.99;
    const networkFee = 1.50;
    const net       = fiatAmount - fee - networkFee;
    return {
      provider: 'transak', direction,
      fiatAmount, fiatCurrency,
      cryptoAmount: net / rate,
      cryptoSymbol, rate,
      fee, feePct, networkFee,
      totalCost: fiatAmount,
      estimatedMins: 10,
      paymentMethods: ['card', 'sepa', 'upi'],
    } as RampQuote;
  },

  openWidget: (quote) => {
    console.log('[Transak] Opening widget for', quote);
  },
};
