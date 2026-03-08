'use client';
import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { BalanceCard } from '@/components/home/BalanceCard';
import { QuickActions } from '@/components/home/QuickActions';
import { PromoBanner } from '@/components/home/PromoBanner';
import { AssetList } from '@/components/home/AssetList';
import { TrendingTabs } from '@/components/home/TrendingTabs';
import { BottomSheet } from '@/components/shared/BottomSheet';
import { Button } from '@/components/shared/Button';
import { ArrowDownLeft, CreditCard, Building, Users, Wallet } from 'lucide-react';
import type { NavTab } from '@/components/layout/BottomNav';
import type { Asset } from '@/components/home/AssetListItem';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [addFundsOpen, setAddFundsOpen] = useState(false);

  const handleAction = (id: string) => {
    console.log('Quick action:', id);
    if (id === 'deposit') setAddFundsOpen(true);
  };

  const handleAssetPress = (asset: Asset) => {
    console.log('Asset pressed:', asset.symbol);
  };

  return (
    <PageWrapper
      activeTab={activeTab}
      onTabChange={setActiveTab}
      unreadNotifications={3}
      badges={{ trade: 2 }}
      user={{ name: 'Alex Chen', id: 'RWA-88421' }}
    >
      <div className="space-y-0">
        <BalanceCard
          totalBalance={67_240.82}
          fiatEquivalent={67_240.82}
          pnl24h={1_284.30}
          pnl24hPercent={1.95}
          onAddFunds={() => setAddFundsOpen(true)}
          onExpandBalance={() => {}}
        />
        <QuickActions onAction={handleAction} />
        <PromoBanner onJoin={id => console.log('Promo joined:', id)} />
        <TrendingTabs />
        <AssetList onAssetPress={handleAssetPress} onViewAll={() => setActiveTab('markets')} />
      </div>

      {/* Add Funds Bottom Sheet */}
      <BottomSheet open={addFundsOpen} onClose={() => setAddFundsOpen(false)} title="Add Funds">
        <div className="space-y-1 pb-2">
          {[
            { icon: <ArrowDownLeft className="w-5 h-5 text-amber-400" />, label: 'Deposit Crypto',    sub: 'BTC, ETH, USDT and more' },
            { icon: <CreditCard className="w-5 h-5 text-azure-400" />,   label: 'Buy with Card',      sub: 'Visa, Mastercard, Apple Pay' },
            { icon: <Building className="w-5 h-5 text-sage-400" />,      label: 'Bank Transfer',      sub: 'SEPA, SWIFT, ACH' },
            { icon: <Users className="w-5 h-5 text-violet-400" />,       label: 'P2P Transfer',       sub: 'Trade peer-to-peer' },
            { icon: <Wallet className="w-5 h-5 text-emerald-400" />,     label: 'Other Methods',      sub: 'PayPal, Venmo, Cash App' },
          ].map(item => (
            <button key={item.label} className="flex items-center gap-4 w-full px-4 py-4 rounded-2xl hover:bg-midnight-800 transition-all active:scale-[0.98]">
              <div className="w-10 h-10 rounded-xl bg-midnight-800 border border-midnight-700 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-charcoal-100">{item.label}</p>
                <p className="text-xs text-charcoal-500 mt-0.5">{item.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </BottomSheet>
    </PageWrapper>
  );
}
