'use client';
/**
 * Deposit Screen
 *
 * Flow:
 *   1. Enter fiat amount + currency
 *   2. Fetch quotes from all providers via rampStore
 *   3. Select provider + payment method
 *   4. Confirm → provider widget opens (Phase 8)
 *
 * State: useRampStore (direction fixed to 'deposit')
 * Providers: Onramper (default) | MoonPay | Ramp Network | Transak | Wire
 * Router:    lib/api/ramps/index.ts picks best automatically
 */
import React, { useEffect } from 'react';
import { IconArrowBarToDown } from '@tabler/icons-react';
import { AmountInput, QuoteCard, PaymentMethodSelector } from '@/components/patterns/ramp';
import { Text, Spacer, Divider } from '@/components/primitives';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useRampStore } from '@/store';

export default function DepositPage() {
  const { toast } = useToast();
  const {
    fiatAmount, fiatCurrency, quotes, bestQuote,
    activeQuote, isLoadingQuotes, selectedMethod,
    setDirection, setFiatAmount, setFiatCurrency,
    setActiveQuote, setSelectedMethod, fetchQuotes, executeRamp,
  } = useRampStore();

  // Lock direction to deposit
  useEffect(() => { setDirection('deposit'); }, []);

  // Fetch quotes when amount changes (debounced by user stopping typing)
  useEffect(() => {
    if (fiatAmount < 10) return;
    const t = setTimeout(() => fetchQuotes(), 600);
    return () => clearTimeout(t);
  }, [fiatAmount, fiatCurrency]);

  const handleConfirm = async () => {
    if (!activeQuote || !selectedMethod) {
      toast('Please select a payment method', 'warning');
      return;
    }
    await executeRamp();
    toast('Redirecting to payment provider…', 'info');
  };

  const canConfirm = !!activeQuote && !!selectedMethod && !isLoadingQuotes;

  return (
    <div className="px-4 pt-4 pb-8">
      {/* Direction badge */}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background:'rgba(52,211,153,0.12)', color:'var(--profit)', border:'1px solid rgba(52,211,153,0.25)' }}>
          <IconArrowBarToDown size={18} stroke={1.75}/>
        </span>
        <div>
          <Text variant="smallSemi" color="primary">Deposit Funds</Text>
          <Text variant="micro" color="tertiary">Fiat → Crypto · Best rate automatically selected</Text>
        </div>
      </div>

      {/* Amount input */}
      <AmountInput
        amount={fiatAmount}
        currency={fiatCurrency}
        onChange={setFiatAmount}
        onCurrency={setFiatCurrency}
      />

      <Spacer size="5" />
      <Divider strength="subtle" />
      <Spacer size="4" />

      {/* Quotes */}
      <Text variant="title" color="primary">Select Provider</Text>
      <Spacer size="3" />

      {fiatAmount < 10 ? (
        <Text variant="small" color="tertiary">Enter an amount of at least $10 to see quotes.</Text>
      ) : isLoadingQuotes ? (
        <div className="flex items-center gap-3 py-4">
          <Spinner size="sm" />
          <Text variant="small" color="tertiary">Fetching best rates…</Text>
        </div>
      ) : quotes.length === 0 ? (
        <Text variant="small" color="tertiary">No providers available for this amount. Try a different amount or currency.</Text>
      ) : (
        <div className="flex flex-col gap-3">
          {quotes.map(q => (
            <QuoteCard
              key={q.provider}
              quote={q}
              selected={activeQuote?.provider === q.provider}
              isBest={bestQuote?.provider === q.provider}
              onSelect={() => setActiveQuote(q)}
            />
          ))}
        </div>
      )}

      {/* Payment method */}
      {activeQuote && (
        <>
          <Spacer size="5" />
          <Divider strength="subtle" />
          <Spacer size="4" />
          <Text variant="title" color="primary">Payment Method</Text>
          <Spacer size="3" />
          <PaymentMethodSelector
            methods={activeQuote.paymentMethods ?? []}
            selected={selectedMethod}
            onSelect={setSelectedMethod}
          />
        </>
      )}

      {/* Summary + confirm */}
      {activeQuote && selectedMethod && (
        <>
          <Spacer size="5" />
          <div className="p-4 rounded-2xl flex flex-col gap-2"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
            {[
              { label:'You pay',     value:`$${fiatAmount.toFixed(2)} ${fiatCurrency}` },
              { label:'Fee',         value:`$${activeQuote.fee.toFixed(2)} (${activeQuote.feePct}%)` },
              { label:'You receive', value:`${activeQuote.cryptoAmount.toFixed(6)} ${activeQuote.cryptoSymbol}` },
              { label:'Est. time',   value:`~${activeQuote.estimatedMins} min` },
            ].map(row => (
              <div key={row.label} className="flex justify-between">
                <Text variant="caption" color="tertiary">{row.label}</Text>
                <Text variant="captionMedium" color="primary" numeric>{row.value}</Text>
              </div>
            ))}
          </div>

          <Spacer size="4" />

          <button
            onClick={handleConfirm}
            disabled={!canConfirm}
            className="w-full h-13 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            style={{
              background: 'rgba(52,211,153,0.18)',
              color:      'var(--profit)',
              border:     '1px solid rgba(52,211,153,0.35)',
              height:     52,
            }}>
            Continue to Payment
          </button>
        </>
      )}
    </div>
  );
}
