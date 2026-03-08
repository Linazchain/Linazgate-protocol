'use client';
import React, { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, RefreshCw, ArrowRightLeft, Download } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';
import { EmptyState } from '@/components/shared/EmptyState';

type TxType   = 'all' | 'deposit' | 'withdrawal' | 'trade' | 'transfer';
type TxStatus = 'completed' | 'pending' | 'failed';

interface Tx {
  id: string; type: Exclude<TxType,'all'>; asset: string;
  amount: number; status: TxStatus; time: string; txHash?: string;
}

const TXS: Tx[] = [
  { id: '1', type: 'deposit',    asset: 'BTC',  amount: 0.05,    status: 'completed', time: 'Mar 7, 14:22', txHash: '0xabc...' },
  { id: '2', type: 'trade',      asset: 'ETH',  amount: -1.2,    status: 'completed', time: 'Mar 7, 13:55' },
  { id: '3', type: 'withdrawal', asset: 'USDT', amount: -500,    status: 'pending',   time: 'Mar 7, 12:10' },
  { id: '4', type: 'transfer',   asset: 'BNB',  amount: 2,       status: 'completed', time: 'Mar 6, 18:04' },
  { id: '5', type: 'deposit',    asset: 'RETA', amount: 200,     status: 'completed', time: 'Mar 6, 09:30' },
  { id: '6', type: 'trade',      asset: 'GLDT', amount: -0.25,   status: 'failed',    time: 'Mar 5, 22:15' },
];

const typeIcon: Record<string, React.ReactNode> = {
  deposit:    <ArrowDownLeft className="w-4 h-4 text-emerald-400" />,
  withdrawal: <ArrowUpRight className="w-4 h-4 text-red-400" />,
  trade:      <RefreshCw className="w-4 h-4 text-azure-400" />,
  transfer:   <ArrowRightLeft className="w-4 h-4 text-violet-400" />,
};

const statusVariant: Record<TxStatus, 'success' | 'warning' | 'danger'> = {
  completed: 'success', pending: 'warning', failed: 'danger',
};

const TABS: TxType[] = ['all', 'deposit', 'withdrawal', 'trade', 'transfer'];

export const TransactionHistory: React.FC = () => {
  const [tab, setTab] = useState<TxType>('all');
  const visible = tab === 'all' ? TXS : TXS.filter(t => t.type === tab);

  return (
    <div className="px-4 mt-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-charcoal-200">Transaction History</h2>
        <button className="flex items-center gap-1 text-xs text-azure-400 hover:text-azure-300 transition-colors">
          <Download className="w-3.5 h-3.5" /> Export
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto mb-3" style={{ scrollbarWidth: 'none' }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium flex-shrink-0 transition-all ${tab === t ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 border border-transparent hover:text-charcoal-300'}`}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Rows */}
      {visible.length === 0 ? (
        <EmptyState title="No transactions" description="Your transaction history will appear here." className="py-8" />
      ) : (
        <div className="space-y-2">
          {visible.map(tx => {
            const isIn = tx.amount > 0;
            return (
              <div key={tx.id} className="flex items-center gap-3 px-3 py-3 rounded-2xl bg-midnight-800/50 border border-midnight-700/50 hover:border-midnight-600 transition-all cursor-pointer active:scale-[0.98]">
                <div className="w-9 h-9 rounded-xl bg-midnight-800 border border-midnight-700 flex items-center justify-center flex-shrink-0">
                  {typeIcon[tx.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-charcoal-100 capitalize">{tx.type}</p>
                  <p className="text-xs text-charcoal-600">{tx.time}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold font-mono ${isIn ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isIn ? '+' : ''}{tx.amount} {tx.asset}
                  </p>
                  <Badge variant={statusVariant[tx.status]} size="sm">{tx.status}</Badge>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default TransactionHistory;
