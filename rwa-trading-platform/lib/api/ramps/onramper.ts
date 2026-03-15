/**
 * Onramper — aggregator, default for all users.
 * Docs: https://docs.onramper.com
 * Phase 8: replace stub with real Onramper SDK calls.
 */
import type { RampProviderAdapter } from './types';
import type { RampQuote } from '@/types/ramp';

export const onramper: RampProviderAdapter = {
  id:      'onramper',
  name:    'Onramper',
  logo:    '/ramp-logos/onramper.svg',
  minUsd:  10,
  maxUsd:  50000,
  regions: ['global'],

  getQuote: async ({ direction, fiatAmount, fiatCurrency, cryptoSymbol }) => {
    // Phase 8: GET https://api.onramper.com/quotes
    await new Promise(r => setTimeout(r, 400));
    const feePct    = 1.5;
    const rate      = cryptoSymbol === 'BTC' ? 67842 : cryptoSymbol === 'ETH' ? 3541 : 1;
    const fee       = fiatAmount * (feePct / 100);
    const networkFee = 2.50;
    const net       = fiatAmount - fee - networkFee;
    return {
      provider: 'onramper', direction,
      fiatAmount, fiatCurrency,
      cryptoAmount: net / rate,
      cryptoSymbol, rate,
      fee, feePct, networkFee,
      totalCost: fiatAmount,
      estimatedMins: 5,
      paymentMethods: ['card', 'apple_pay', 'google_pay', 'sepa', 'open_banking'],
    } as RampQuote;
  },

  openWidget: (quote) => {
    // Phase 8: window.open(`https://widget.onramper.com?...${quote}`)
    console.log('[Onramper] Opening widget for', quote);
  },
};
