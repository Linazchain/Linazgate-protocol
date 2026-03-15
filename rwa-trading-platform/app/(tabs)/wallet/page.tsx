'use client';
/**
 * Wallet Screen
 *
 * Sections:
 *   1. WalletBalanceCard — total balance, icons: deposit/withdraw/swap/history
 *   2. Positions         — card per position, allocation bar, PNL
 *   3. Transaction History — filtered by All/Deposit/Withdraw/Trade/Swap
 *
 * All state from stores:
 *   - usePortfolioStore → balance, PNL
 *   - useWalletStore    → positions, transactions, filter
 *
 * Principle 8: Screen = layout only.
 */
import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  WalletBalanceCard, PositionCard,
  TxFilterBar, TransactionRow,
} from '@/components/patterns/wallet';
import { Text, Spacer, Divider } from '@/components/primitives';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { IconReceipt } from '@tabler/icons-react';
import { useWalletStore, usePortfolioStore } from '@/store';

export default function WalletPage() {
  const router    = useRouter();
  const historyRef = useRef<HTMLDivElement>(null);

  const { portfolio }                               = usePortfolioStore();
  const { positions, txFilter, setTxFilter, filteredTx, isLoading } = useWalletStore();

  const transactions = filteredTx();

  const scrollToHistory = () =>
    historyRef.current?.scrollIntoView({ behavior:'smooth', block:'start' });

  return (
    <div>
      {/* Balance card */}
      <WalletBalanceCard
        onDeposit={()  => router.push('/wallet/deposit')}
        onWithdraw={() => router.push('/wallet/withdraw')}
        onSwap={()     => router.push('/trade')}
        onHistory={scrollToHistory}
      />

      <Spacer size="5" />

      {/* Positions */}
      <div className="px-4">
        <Text variant="title" color="primary">Positions</Text>
        <Spacer size="3" />
        {positions.length === 0 ? (
          <EmptyState
            title="No open positions"
            description="Assets you own will appear here"
          />
        ) : (
          <div className="flex flex-col gap-3">
            {positions.map(p => (
              <PositionCard
                key={p.assetId}
                position={p}
                totalValue={portfolio.totalValueUsdt}
              />
            ))}
          </div>
        )}
      </div>

      <Spacer size="6" />
      <Divider strength="subtle" />

      {/* Transaction history */}
      <div ref={historyRef}>
        <div className="flex items-center justify-between px-4 pt-5 pb-1">
          <Text variant="title" color="primary">History</Text>
          <Text variant="micro" color="tertiary" numeric>{transactions.length} transactions</Text>
        </div>

        {/* Filter tabs — reads/writes walletStore.txFilter */}
        <TxFilterBar active={txFilter} onChange={setTxFilter} />

        <Divider strength="subtle" />

        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <SkeletonAssetRow key={i} />)
        ) : transactions.length === 0 ? (
          <EmptyState
            icon={<IconReceipt size={28} stroke={1.5} />}
            title="No transactions"
            description={txFilter === 'all' ? 'Your transaction history will appear here' : `No ${txFilter} transactions yet`}
            action={txFilter !== 'all' ? { label:'Clear filter', onClick:() => setTxFilter('all') } : undefined}
          />
        ) : (
          transactions.map(tx => <TransactionRow key={tx.id} tx={tx} />)
        )}
      </div>

      <Spacer size="4" />
    </div>
  );
}
