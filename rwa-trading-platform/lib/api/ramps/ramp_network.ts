/**
 * Ramp Network — Europe low-fee, Open Banking.
 * Docs: https://docs.ramp.network
 * Phase 8: replace with real Ramp SDK.
 */
import type { RampProviderAdapter } from './types';
import type { RampQuote } from '@/types/ramp';

export const rampNetwork: RampProviderAdapter = {
  id:      'ramp_network',
  name:    'Ramp',
  logo:    '/ramp-logos/ramp.svg',
  minUsd:  10,
  maxUsd:  20000,
  regions: ['GB', 'DE', 'FR', 'NL', 'ES', 'IT', 'PL', 'SE', 'NO', 'DK'],

  getQuote: async ({ direction, fiatAmount, fiatCurrency, cryptoSymbol }) => {
    await new Promise(r => setTimeout(r, 300));
    const feePct    = 0.99;
    const rate      = cryptoSymbol === 'BTC' ? 67842 : cryptoSymbol === 'ETH' ? 3541 : 1;
    const fee       = fiatAmount * (feePct / 100);
    const networkFee = 1.0;
    const net       = fiatAmount - fee - networkFee;
    return {
      provider: 'ramp_network', direction,
      fiatAmount, fiatCurrency,
      cryptoAmount: net / rate,
      cryptoSymbol, rate,
      fee, feePct, networkFee,
      totalCost: fiatAmount,
      estimatedMins: 2,
      paymentMethods: ['open_banking', 'sepa', 'card'],
    } as RampQuote;
  },

  openWidget: (quote) => {
    console.log('[Ramp Network] Opening widget for', quote);
  },
};
