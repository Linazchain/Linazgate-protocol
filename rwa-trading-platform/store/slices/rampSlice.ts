/**
 * Ramp store — quotes, selected provider, transaction state.
 * Components read from here. Never from lib/api/ramps directly.
 */
import { create } from 'zustand';
import type { RampQuote, RampTransaction, RampDirection, FiatCurrency, RampProvider, PaymentMethod } from '@/types/ramp';
import { getBestProvider, getAllQuotes } from '@/lib/api/ramps';

interface RampState {
  direction:       RampDirection;
  fiatAmount:      number;
  fiatCurrency:    FiatCurrency;
  cryptoSymbol:    string;
  selectedMethod:  PaymentMethod | null;
  quotes:          RampQuote[];
  bestQuote:       RampQuote | null;
  activeQuote:     RampQuote | null;
  isLoadingQuotes: boolean;
  transactions:    RampTransaction[];

  setDirection:     (d: RampDirection) => void;
  setFiatAmount:    (a: number) => void;
  setFiatCurrency:  (c: FiatCurrency) => void;
  setCryptoSymbol:  (s: string) => void;
  setSelectedMethod:(m: PaymentMethod) => void;
  setActiveQuote:   (q: RampQuote) => void;
  fetchQuotes:      () => Promise<void>;
  executeRamp:      () => Promise<void>;
}

export const useRampStore = create<RampState>((set, get) => ({
  direction:       'deposit',
  fiatAmount:      100,
  fiatCurrency:    'USD',
  cryptoSymbol:    'USDT',
  selectedMethod:  null,
  quotes:          [],
  bestQuote:       null,
  activeQuote:     null,
  isLoadingQuotes: false,
  transactions:    [],

  setDirection:     (direction)      => set({ direction }),
  setFiatAmount:    (fiatAmount)     => set({ fiatAmount }),
  setFiatCurrency:  (fiatCurrency)   => set({ fiatCurrency }),
  setCryptoSymbol:  (cryptoSymbol)   => set({ cryptoSymbol }),
  setSelectedMethod:(selectedMethod) => set({ selectedMethod }),
  setActiveQuote:   (activeQuote)    => set({ activeQuote }),

  fetchQuotes: async () => {
    const { direction, fiatAmount, fiatCurrency, cryptoSymbol } = get();
    set({ isLoadingQuotes: true, quotes: [] });
    const quotes = await getAllQuotes({ direction, fiatAmount, fiatCurrency, cryptoSymbol });
    const best   = getBestProvider({ direction, fiatAmount, fiatCurrency, cryptoSymbol });
    const bestQ  = quotes.find(q => q.provider === best.id) ?? quotes[0] ?? null;
    set({ quotes, bestQuote: bestQ, activeQuote: bestQ, isLoadingQuotes: false });
  },

  executeRamp: async () => {
    const { activeQuote, selectedMethod } = get();
    if (!activeQuote) return;
    // Phase 8: call provider.openWidget(activeQuote) → redirect to provider
    const provider = (await import('@/lib/api/ramps')).ALL_PROVIDERS
      .find(p => p.id === activeQuote.provider);
    provider?.openWidget(activeQuote);
    // Record pending transaction
    const tx: RampTransaction = {
      id:           `ramp-${Date.now()}`,
      provider:     activeQuote.provider,
      direction:    activeQuote.direction,
      status:       'pending',
      fiatAmount:   activeQuote.fiatAmount,
      fiatCurrency: activeQuote.fiatCurrency,
      cryptoAmount: activeQuote.cryptoAmount,
      cryptoSymbol: activeQuote.cryptoSymbol,
      fee:          activeQuote.fee,
      paymentMethod: selectedMethod ?? 'card',
      createdAt:    Date.now(),
    };
    set(s => ({ transactions: [tx, ...s.transactions] }));
  },
}));
