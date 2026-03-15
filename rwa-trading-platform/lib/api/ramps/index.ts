/**
 * Ramp router — selects best provider based on amount + region.
 *
 * Routing logic:
 *   < $500   → Onramper (aggregator, best coverage)
 *   $500–10K → MoonPay (best UX) or Ramp Network (EU, low fee)
 *   > $10K   → Wire (institutional)
 *
 * Phase 8: add geolocation to route EU users → Ramp Network,
 *   Africa users → Yellow Card/Binance Pay, India → UPI.
 */
import { onramper }   from './onramper';
import { moonpay }    from './moonpay';
import { rampNetwork } from './ramp_network';
import { transak }    from './transak';
import { wire }       from './wire';
import type { RampProviderAdapter } from './types';
import type { RampDirection, FiatCurrency } from '@/types/ramp';

export const ALL_PROVIDERS: RampProviderAdapter[] = [
  onramper, moonpay, rampNetwork, transak, wire,
];

export interface RouterParams {
  direction:    RampDirection;
  fiatAmount:   number;
  fiatCurrency: FiatCurrency;
  cryptoSymbol: string;
  region?:      string;   // ISO country code, Phase 8: from user profile
}

export function getBestProvider(params: RouterParams): RampProviderAdapter {
  const { fiatAmount, region } = params;

  // Institutional — always wire
  if (fiatAmount >= 10000) return wire;

  // Europe — prefer Ramp Network for low fees
  const euRegions = ['GB','DE','FR','NL','ES','IT','PL','SE','NO','DK'];
  if (region && euRegions.includes(region) && fiatAmount >= 20) return rampNetwork;

  // Mid-tier — MoonPay for best UX
  if (fiatAmount >= 500) return moonpay;

  // Default — Onramper aggregator
  return onramper;
}

export async function getAllQuotes(params: RouterParams) {
  const eligible = ALL_PROVIDERS.filter(
    p => params.fiatAmount >= p.minUsd && params.fiatAmount <= p.maxUsd
  );
  const quotes = await Promise.allSettled(
    eligible.map(p => p.getQuote(params))
  );
  return quotes
    .filter(r => r.status === 'fulfilled')
    .map(r => (r as PromiseFulfilledResult<any>).value);
}

export { onramper, moonpay, rampNetwork, transak, wire };
