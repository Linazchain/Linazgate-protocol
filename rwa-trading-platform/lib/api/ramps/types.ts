/**
 * Internal ramp provider interface.
 * Phase 8: each file implements this interface with real API calls.
 */
import type { RampQuote, RampDirection, FiatCurrency, RampProvider } from '@/types/ramp';

export interface RampProviderAdapter {
  id:          RampProvider;
  name:        string;
  logo:        string;           // path to public/ramp-logos/
  minUsd:      number;
  maxUsd:      number;
  regions:     string[];         // ISO country codes or ['global']
  getQuote: (params: {
    direction:    RampDirection;
    fiatAmount:   number;
    fiatCurrency: FiatCurrency;
    cryptoSymbol: string;
  }) => Promise<RampQuote>;
  openWidget: (quote: RampQuote) => void;  // opens provider iframe/popup
}
