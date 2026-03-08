'use client';
import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { DiscoverContent } from '@/components/discover/DiscoverContent';
import type { NavTab } from '@/components/layout/BottomNav';

export default function DiscoverPage() {
  const [activeTab, setActiveTab] = useState<NavTab>('discover');
  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <DiscoverContent />
    </PageWrapper>
  );
}
