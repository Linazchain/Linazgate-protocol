'use client';
/**
 * Withdraw Screen
 *
 * Same architecture as Deposit — direction fixed to 'withdraw'.
 * Crypto → Fiat via same provider network.
 */
import React, { useEffect } from 'react';
import { IconCashBanknote } from '@tabler/icons-react';
import { AmountInput, QuoteCard, PaymentMethodSelector } from '@/components/patterns/ramp';
import { Text, Spacer, Divider } from '@/components/primitives';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useRampStore } from '@/store';

export default function WithdrawPage() {
  const { toast } = useToast();
  const {
    fiatAmount, fiatCurrency, quotes, bestQuote,
    activeQuote, isLoadingQuotes, selectedMethod,
    setDirection, setFiatAmount, setFiatCurrency,
    setActiveQuote, setSelectedMethod, fetchQuotes, executeRamp,
  } = useRampStore();

  useEffect(() => { setDirection('withdraw'); }, []);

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
    toast('Withdraw initiated — funds arriving soon', 'success');
  };

  return (
    <div className="px-4 pt-4 pb-8">
      <div className="flex items-center gap-2 mb-5">
        <span className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background:'rgba(248,113,113,0.10)', color:'var(--loss)', border:'1px solid rgba(248,113,113,0.25)' }}>
          <IconCashBanknote size={18} stroke={1.75}/>
        </span>
        <div>
          <Text variant="smallSemi" color="primary">Withdraw Funds</Text>
          <Text variant="micro" color="tertiary">Crypto → Fiat · Sent to your bank or wallet</Text>
        </div>
      </div>

      <AmountInput
        amount={fiatAmount}
        currency={fiatCurrency}
        onChange={setFiatAmount}
        onCurrency={setFiatCurrency}
      />

      <Spacer size="5" />
      <Divider strength="subtle" />
      <Spacer size="4" />

      <Text variant="title" color="primary">Select Provider</Text>
      <Spacer size="3" />

      {fiatAmount < 10 ? (
        <Text variant="small" color="tertiary">Enter an amount of at least $10 to see options.</Text>
      ) : isLoadingQuotes ? (
        <div className="flex items-center gap-3 py-4">
          <Spinner size="sm" />
          <Text variant="small" color="tertiary">Fetching best rates…</Text>
        </div>
      ) : quotes.length === 0 ? (
        <Text variant="small" color="tertiary">No providers available. Try a different amount.</Text>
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

      {activeQuote && (
        <>
          <Spacer size="5" />
          <Divider strength="subtle" />
          <Spacer size="4" />
          <Text variant="title" color="primary">Receive Via</Text>
          <Spacer size="3" />
          <PaymentMethodSelector
            methods={activeQuote.paymentMethods ?? []}
            selected={selectedMethod}
            onSelect={setSelectedMethod}
          />
        </>
      )}

      {activeQuote && selectedMethod && (
        <>
          <Spacer size="5" />
          <div className="p-4 rounded-2xl flex flex-col gap-2"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
            {[
              { label:'You send',    value:`${activeQuote.cryptoAmount.toFixed(6)} ${activeQuote.cryptoSymbol}` },
              { label:'Fee',         value:`$${activeQuote.fee.toFixed(2)}` },
              { label:'You receive', value:`$${fiatAmount.toFixed(2)} ${fiatCurrency}` },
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
            className="w-full rounded-2xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center"
            style={{
              background: 'rgba(248,113,113,0.15)',
              color:      'var(--loss)',
              border:     '1px solid rgba(248,113,113,0.30)',
              height:     52,
            }}>
            Confirm Withdraw
          </button>
        </>
      )}
    </div>
  );
}
