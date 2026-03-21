'use client';
/**
 * Transaction Detail Screen
 * Shows full on-chain details for a transaction.
 * Data from walletStore — falls back to chain explorer link.
 */
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  IconArrowBarToDown, IconCashBanknote, IconArrowsLeftRight,
  IconChartCandle, IconExternalLink, IconCopy, IconCircleCheck,
  IconClock, IconX,
} from '@tabler/icons-react';
import { Text, Spacer, Divider } from '@/components/primitives';
import { useWalletStore, useChainStore } from '@/store';
import { useToast } from '@/components/ui/Toast';

const TYPE_META: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  deposit:  { label:'Deposit',  color:'var(--profit)', bg:'rgba(52,211,153,0.12)',  icon:<IconArrowBarToDown  size={20} stroke={1.75}/> },
  withdraw: { label:'Withdraw', color:'var(--loss)',   bg:'rgba(248,113,113,0.12)', icon:<IconCashBanknote    size={20} stroke={1.75}/> },
  trade:    { label:'Trade',    color:'var(--info)',   bg:'rgba(96,165,250,0.12)',  icon:<IconChartCandle     size={20} stroke={1.75}/> },
  swap:     { label:'Swap',     color:'#a78bfa',       bg:'rgba(167,139,250,0.12)', icon:<IconArrowsLeftRight size={20} stroke={1.75}/> },
};

const STATUS_META: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  completed: { label:'Confirmed', color:'var(--profit)', icon:<IconCircleCheck size={16} stroke={2}/> },
  pending:   { label:'Pending',   color:'var(--warning)',icon:<IconClock       size={16} stroke={2}/> },
  failed:    { label:'Failed',    color:'var(--loss)',   icon:<IconX           size={16} stroke={2}/> },
};

const fmtDate = (ts: number): string => {
  const d = new Date(ts);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()} · ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')} UTC`;
};

export default function TransactionDetailPage() {
  const { id }    = useParams<{ id: string }>();
  const router    = useRouter();
  const { toast } = useToast();
  const { transactions } = useWalletStore();
  const { txHistory }    = useChainStore();

  // Look in both wallet store and chain store
  const tx = transactions.find(t => t.id === id)
          ?? txHistory.find(t => t.hash === id);

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => toast(`${label} copied`, 'success'));
  };

  if (!tx) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
        <Text variant="title" color="primary">Transaction not found</Text>
        <Spacer size="3" />
        <Text variant="small" color="tertiary">This transaction may have been pruned from local history.</Text>
        <Spacer size="6" />
        <button onClick={() => router.back()}
          className="px-5 py-2.5 rounded-xl text-sm font-medium"
          style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.12)' }}>
          Go Back
        </button>
      </div>
    );
  }

  // Handle both transaction types
  const isTx      = 'type' in tx;
  const txType    = isTx ? (tx as any).type    : 'trade';
  const txStatus  = isTx ? (tx as any).status  : 'confirmed';
  const txHash    = isTx ? (tx as any).txHash  : (tx as any).hash;
  const txAmount  = isTx ? (tx as any).amount  : null;
  const txSymbol  = isTx ? (tx as any).symbol  : null;
  const txUsd     = isTx ? (tx as any).valueUsdt : null;
  const txTs      = isTx ? (tx as any).timestamp : (tx as any).timestamp;
  const meta      = TYPE_META[txType]   ?? TYPE_META.trade;
  const statusMeta = STATUS_META[txStatus] ?? STATUS_META.completed;

  const explorerUrl = `https://amoy.polygonscan.com/tx/${txHash}`;

  return (
    <div className="px-4 pt-4 pb-8">
      {/* Icon + type */}
      <div className="flex flex-col items-center py-8">
        <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-4"
          style={{ background: meta.bg, color: meta.color, border:`1px solid ${meta.color}30` }}>
          {meta.icon}
        </div>
        <Text variant="heading3" color="primary">{meta.label}</Text>
        <Spacer size="2" />
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background:`${statusMeta.color}18`, color:statusMeta.color, border:`1px solid ${statusMeta.color}30` }}>
          {statusMeta.icon}
          {statusMeta.label}
        </span>
      </div>

      {/* Amount */}
      {txAmount && (
        <>
          <div className="flex flex-col items-center py-4 rounded-2xl mb-4"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
            <Text variant="heading1" color="primary" numeric>
              {txType === 'withdraw' ? '-' : '+'}{txAmount.toFixed(6)} {txSymbol}
            </Text>
            {txUsd && (
              <Text variant="small" color="tertiary" numeric>
                ≈ ${txUsd.toLocaleString('en-US', { maximumFractionDigits:2 })} USDT
              </Text>
            )}
          </div>
        </>
      )}

      <Divider strength="subtle" />
      <Spacer size="4" />

      {/* Details */}
      <Text variant="title" color="primary">Details</Text>
      <Spacer size="3" />

      <div className="flex flex-col gap-0 rounded-2xl overflow-hidden"
        style={{ border:'1px solid rgba(255,255,255,0.08)' }}>
        {[
          { label:'Date',      value: txTs ? fmtDate(txTs) : '—', copy: false },
          { label:'Status',    value: statusMeta.label, copy: false },
          { label:'Type',      value: meta.label, copy: false },
          ...(txSymbol ? [{ label:'Asset', value: txSymbol, copy: false }] : []),
          ...(txHash   ? [{ label:'Tx Hash', value: `${txHash.slice(0,10)}…${txHash.slice(-8)}`, full: txHash, copy: true }] : []),
        ].map((row, i, arr) => (
          <div key={row.label}
            className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: i < arr.length-1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
            <Text variant="caption" color="tertiary">{row.label}</Text>
            <div className="flex items-center gap-2">
              <Text variant="captionMedium" color="primary" numeric>{row.value}</Text>
              {row.copy && (
                <button onClick={() => copy((row as any).full ?? row.value, row.label)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg"
                  style={{ color:'var(--text-muted)', background:'rgba(255,255,255,0.06)' }}
                  aria-label={`Copy ${row.label}`}>
                  <IconCopy size={13} stroke={1.75}/>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Explorer link */}
      {txHash && (
        <>
          <Spacer size="4" />
          <a href={explorerUrl} target="_blank" rel="noopener noreferrer"
            className="w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium transition-all active:scale-[0.98]"
            style={{ background:'rgba(255,255,255,0.06)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}>
            <IconExternalLink size={16} stroke={1.75}/>
            View on Polygonscan
          </a>
        </>
      )}

      <Spacer size="4" />
      <button onClick={() => router.back()}
        className="w-full h-12 rounded-2xl flex items-center justify-center text-sm font-medium"
        style={{ color:'var(--text-muted)' }}
        aria-label="Go back">
        Back to Wallet
      </button>
    </div>
  );
}
