'use client';
import React, { useState, useMemo } from 'react';
import { IconArrowsLeftRight } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import { useToast } from '@/components/ui/Toast';
import { usePortfolioStore } from '@/store';
import type { Asset } from '@/types/asset';

type Side = 'buy'|'sell';
type Mode = 'usdt'|'asset';

const PCT = [25, 50, 75, 100];

interface BuySellPanelProps { asset: Asset; }

export const BuySellPanel: React.FC<BuySellPanelProps> = ({ asset }) => {
  const { toast }     = useToast();
  const { portfolio } = usePortfolioStore();
  const [side, setSide]   = useState<Side>('buy');
  const [mode, setMode]   = useState<Mode>('usdt');
  const [input, setInput] = useState('');

  // Balance from store
  const balanceUsdt = portfolio.balances.find(b => b.asset === 'USDT')?.free ?? portfolio.totalValueUsdt;
  const price       = asset.price.current;

  const { usdtAmt, assetAmt } = useMemo(() => {
    const n = parseFloat(input) || 0;
    return mode === 'usdt'
      ? { usdtAmt: n, assetAmt: n / price }
      : { usdtAmt: n * price, assetAmt: n };
  }, [input, mode, price]);

  const handlePct = (pct: number) => {
    const avail = balanceUsdt;
    if (mode === 'usdt') setInput(((avail * pct) / 100).toFixed(2));
    else                 setInput(((avail * pct) / 100 / price).toFixed(6));
  };

  const handleConfirm = () => {
    if (!usdtAmt) { toast('Enter an amount', 'warning'); return; }
    if (usdtAmt > balanceUsdt && side === 'buy') { toast('Insufficient balance', 'error'); return; }
    toast(`${side === 'buy' ? 'Buy' : 'Sell'} order placed — ${assetAmt.toFixed(6)} ${asset.symbol}`, side === 'buy' ? 'success' : 'info');
    setInput('');
  };

  const isValid = usdtAmt > 0 && usdtAmt <= balanceUsdt;

  return (
    <div className="px-4 py-4 rounded-3xl mx-4"
      style={{ background:'rgba(20,20,20,0.65)', backdropFilter:'blur(20px) saturate(160%)', WebkitBackdropFilter:'blur(20px) saturate(160%)', border:'1px solid rgba(255,255,255,0.10)' }}>

      {/* Buy/Sell toggle */}
      <div className="flex rounded-xl p-1 mb-4" style={{ background:'rgba(255,255,255,0.06)' }} role="group" aria-label="Trade side">
        {(['buy','sell'] as Side[]).map(s => (
          <button key={s} onClick={() => setSide(s)}
            className="flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all"
            style={{
              background: side===s ? (s==='buy' ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)') : 'transparent',
              color:      side===s ? (s==='buy' ? 'var(--profit)' : 'var(--loss)') : 'var(--text-muted)',
              border:     side===s ? `1px solid ${s==='buy' ? 'rgba(52,211,153,0.30)' : 'rgba(248,113,113,0.30)'}` : '1px solid transparent',
            }}
            aria-pressed={side===s}
            aria-label={s==='buy' ? 'Buy' : 'Sell'}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 h-12 px-4 rounded-xl mb-3"
        style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)' }}>
        <input type="number" value={input} onChange={e => setInput(e.target.value)}
          placeholder="0.00"
          className="flex-1 bg-transparent text-lg font-semibold outline-none tabular"
          style={{ color:'var(--text-primary)' }}
          aria-label={`Amount in ${mode === 'usdt' ? 'USDT' : asset.symbol}`}
        />
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Text variant="smallSemi" color="secondary">{mode==='usdt' ? 'USDT' : asset.symbol}</Text>
          <button onClick={() => setMode(m => m==='usdt' ? 'asset' : 'usdt')}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/08"
            style={{ color:'var(--text-muted)' }}
            aria-label="Toggle between USDT and asset amount"
          >
            <IconArrowsLeftRight size={14} stroke={2} />
          </button>
        </div>
      </div>

      {/* Conversion */}
      <div className="flex justify-between items-center mb-3 px-1">
        <Text variant="caption" color="tertiary">
          {mode==='usdt'
            ? `≈ ${assetAmt.toFixed(6)} ${asset.symbol}`
            : `≈ $${usdtAmt.toLocaleString('en-US', { maximumFractionDigits:2 })} USDT`
          }
        </Text>
        <Text variant="caption" color="tertiary">
          Avail: ${balanceUsdt.toLocaleString('en-US', { maximumFractionDigits:2 })} USDT
        </Text>
      </div>

      {/* % shortcuts */}
      <div className="flex gap-2 mb-4" role="group" aria-label="Quick percentage">
        {PCT.map(pct => (
          <button key={pct} onClick={() => handlePct(pct)}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-95"
            style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-muted)', border:'1px solid rgba(255,255,255,0.08)' }}
            aria-label={`Use ${pct}% of balance`}
          >
            {pct}%
          </button>
        ))}
      </div>

      {/* Confirm */}
      <button onClick={handleConfirm} disabled={!isValid}
        className="w-full h-12 rounded-xl text-base font-bold transition-all active:scale-[0.98]"
        style={{
          background: isValid ? (side==='buy' ? 'rgba(52,211,153,0.20)' : 'rgba(248,113,113,0.20)') : 'rgba(255,255,255,0.06)',
          color:      isValid ? (side==='buy' ? 'var(--profit)' : 'var(--loss)') : 'var(--text-muted)',
          border:     isValid ? `1px solid ${side==='buy' ? 'rgba(52,211,153,0.35)' : 'rgba(248,113,113,0.35)'}` : '1px solid rgba(255,255,255,0.08)',
          opacity:    isValid ? 1 : 0.5,
          cursor:     isValid ? 'pointer' : 'not-allowed',
        }}
        aria-label={isValid ? `${side==='buy'?'Buy':'Sell'} ${assetAmt.toFixed(4)} ${asset.symbol}` : `Enter amount to ${side}`}
        aria-disabled={!isValid}
      >
        {isValid
          ? `${side==='buy'?'Buy':'Sell'} ${assetAmt.toFixed(4)} ${asset.symbol}`
          : `Enter amount to ${side}`
        }
      </button>
    </div>
  );
};
export default BuySellPanel;
