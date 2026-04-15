"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { BalanceCard, PromoBanner, MarketSection } from "@/components/patterns/home";
import { Spacer } from "@/components/primitives";
import { useMarketStore, usePortfolioStore } from "@/store";

export default function HomePage() {
  const router = useRouter();
  const { refresh: refreshMarket }    = useMarketStore();
  const { refresh: refreshPortfolio } = usePortfolioStore();

  useEffect(() => {
    refreshMarket();
    refreshPortfolio();
  }, []);

  return (
    <div>
      <BalanceCard
        onAddFunds={() => router.push("/wallet/deposit")}
        onDeposit={()  => router.push("/wallet/deposit")}
        onWithdraw={()  => router.push("/wallet/withdraw")}
        onSwap={()      => router.push("/trade")}
      />
      <Spacer size="2" />
      <PromoBanner onCta={(id) => router.push(`/promo/${id}`)} />
      <Spacer size="2" />
      <MarketSection onAssetPress={(a) => router.push(`/asset/${a.id}`)} />
    </div>
  );
}
