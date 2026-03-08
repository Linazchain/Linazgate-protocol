'use client';
import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { TradeInterface } from '@/components/trade/TradeInterface';
import type { NavTab } from '@/components/layout/BottomNav';

export default function TradePage() {
  const [activeTab, setActiveTab] = useState<NavTab>('trade');
  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <TradeInterface />
    </PageWrapper>
  );
}
