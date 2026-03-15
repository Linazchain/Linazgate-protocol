'use client';
/**
 * Home Screen
 *
 * The first screen a returning user sees.
 * Principle 2: Trust is the product.
 *   Balance is the hero. It loads instantly from store, never shows a spinner.
 *   Every action is one tap away.
 *
 * Assembly order mirrors visual hierarchy:
 *   1. Balance (what do I have?)
 *   2. Quick Actions (what can I do?)
 *   3. Promo (what's new?)
 *   4. Markets (what's moving?)
 */
import React from 'react';
import { useRouter } from 'next/navigation';
import { BalanceCard }   from '@/components/patterns/home';
import { QuickActions }  from '@/components/patterns/home';
import { PromoBanner }   from '@/components/patterns/home';
import { MarketSection } from '@/components/patterns/home';
import { Spacer }        from '@/components/primitives';
import type { Asset }    from '@/types/asset';

export default function HomePage() {
  const router = useRouter();

  const handleAction = (id: string) => {
    const routes: Record<string, string> = {
      rewards:  '/rewards',
      referral: '/referral',
      earn:     '/earn',
      deposit:  '/wallet?action=deposit',
      more:     '/more',
    };
    if (routes[id]) router.push(routes[id]);
  };

  const handleAssetPress = (asset: Asset) => {
    router.push(`/asset/${asset.id}`);
  };

  return (
    <>
      <BalanceCard onAddFunds={() => router.push('/wallet?action=deposit')} />
      <Spacer size="4" />
      <QuickActions onAction={handleAction} />
      <Spacer size="2" />
      <PromoBanner onCta={id => router.push(`/promo/${id}`)} />
      <Spacer size="2" />
      <MarketSection onAssetPress={handleAssetPress} />
    </>
  );
}
