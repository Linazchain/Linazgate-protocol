
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  WalletBalanceCard, PositionCard, TxFilterBar, TransactionRow,
} from "@/components/patterns/wallet";
import { Text, Spacer, Divider } from "@/components/primitives";
import { EmptyState }  from "@/components/ui/EmptyState";
import { SkeletonPositionCard, SkeletonAssetRow } from "@/components/ui/Skeleton";
import { useWalletStore, useAuthStore, usePortfolioStore } from "@/store";
import { IconHistory } from "@tabler/icons-react";
import type { TxType } from "@/types/wallet";

export default function WalletPage() {
  const router = useRouter();
  const { transactions, positions, isLoading, refresh } = useWalletStore();
  const { portfolio } = usePortfolioStore();
  const { walletAddress } = useAuthStore();
  const [filter, setFilter] = useState<TxType | "all">("all");

  useEffect(() => {
    const addr = walletAddress();
    refresh(addr ?? undefined);
  }, []);

  const filtered = filter === "all"
    ? transactions
    : transactions.filter(t => t.type === filter);

  return (
    <div>
      <WalletBalanceCard
        onDeposit={()  => router.push("/wallet/deposit")}
        onWithdraw={() => router.push("/wallet/withdraw")}
        onSwap={()     => router.push("/trade")}
        onHistory={()  => {}}
      />

      <Spacer size="5"/>

      <div className="px-4 mb-3">
        <Text variant="title" color="primary">Positions</Text>
      </div>
      {isLoading
        ? Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="px-4 mb-3"><SkeletonPositionCard/></div>
          ))
        : positions.length === 0
          ? <EmptyState icon={<IconHistory size={24} stroke={1.5}/>} title="No positions" description="Your open positions will appear here"/>
          : <div className="px-4 flex flex-col gap-3">
              {positions.map(p => <PositionCard key={p.assetId} position={p} totalValue={portfolio.totalValueUsdt}/>)}
            </div>
      }

      <Spacer size="5"/><Divider strength="subtle"/>

      <div className="px-4 pt-4 mb-2">
        <Text variant="title" color="primary">History</Text>
      </div>
      <TxFilterBar active={filter} onChange={f => setFilter(f as TxType | "all")}/>

      {isLoading
        ? Array.from({ length: 5 }).map((_, i) => <SkeletonAssetRow key={i}/>)
        : filtered.length === 0
          ? <EmptyState icon={<IconHistory size={24} stroke={1.5}/>} title="No transactions" description="Your transaction history will appear here"/>
          : filtered.map(tx => <TransactionRow key={tx.id} tx={tx}/>)
      }
      <Spacer size="4"/>
    </div>
  );
}
