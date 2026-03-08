

================================================================
FILE: ./app/(tabs)/discover/page.tsx
================================================================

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


================================================================
FILE: ./app/(tabs)/home/page.tsx
================================================================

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


================================================================
FILE: ./app/(tabs)/markets/page.tsx
================================================================

'use client';
import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { MarketHeader } from '@/components/markets/MarketHeader';
import { SearchBar } from '@/components/markets/SearchBar';
import { MarketFilters, FilterState, defaultFilters } from '@/components/markets/MarketFilters';
import { AssetRow } from '@/components/markets/AssetRow';
import { AssetCard } from '@/components/markets/AssetCard';
import { LayoutList, LayoutGrid } from 'lucide-react';
import type { NavTab } from '@/components/layout/BottomNav';
import type { Asset } from '@/components/home/AssetListItem';

const ALL_ASSETS: Asset[] = [
  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',             iconBg: '#F7931A', iconText: '₿',  price: 67240,   fiatPrice: 67240,   change24h: 1.83,  volume24h: 42_800_000_000, category: 'crypto' },
  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',            iconBg: '#627EEA', iconText: 'Ξ',  price: 3518.90, fiatPrice: 3518.90, change24h: -0.72, volume24h: 18_200_000_000, category: 'crypto' },
  { id: 'bnb',  symbol: 'BNB',  name: 'BNB Chain',           iconBg: '#F3BA2F', iconText: 'B',  price: 412.30,  fiatPrice: 412.30,  change24h: 2.14,  volume24h: 1_400_000_000,  category: 'crypto' },
  { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A', iconBg: '#10b981', iconText: 'RE', price: 2.847,   fiatPrice: 2.847,   change24h: 5.32,  volume24h: 84_000_000,     category: 'estate' },
  { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',          iconBg: '#f59e0b', iconText: 'Au', price: 1924.6,  fiatPrice: 1924.6,  change24h: 0.91,  volume24h: 620_000_000,    category: 'commodity' },
  { id: 'tbnd', symbol: 'TBND', name: 'Treasury Bond Token', iconBg: '#3b82f6', iconText: 'TB', price: 98.24,   fiatPrice: 98.24,   change24h: -0.18, volume24h: 210_000_000,    category: 'bond' },
  { id: 'spx',  symbol: 'SPX',  name: 'S&P 500 Token',       iconBg: '#8b5cf6', iconText: 'SP', price: 521.80,  fiatPrice: 521.80,  change24h: 0.54,  volume24h: 340_000_000,    category: 'equity' },
  { id: 'oilt', symbol: 'OILT', name: 'Oil Futures Token',   iconBg: '#6b7280', iconText: 'OL', price: 78.35,   fiatPrice: 78.35,   change24h: -1.24, volume24h: 95_000_000,     category: 'commodity' },
  { id: 'artf', symbol: 'ARTF', name: 'Art NFT Fund',        iconBg: '#ec4899', iconText: 'AR', price: 145.20,  fiatPrice: 145.20,  change24h: 3.67,  volume24h: 28_000_000,     category: 'equity' },
  { id: 'crbn', symbol: 'CRBN', name: 'Carbon Credits Token',iconBg: '#14b8a6', iconText: 'CC', price: 32.18,   fiatPrice: 32.18,   change24h: 7.44,  volume24h: 41_000_000,     category: 'commodity' },
];

export default function MarketsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<NavTab>('markets');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [favorites, setFavorites] = useState<string[]>(['btc', 'reta']);

  const filtered = useMemo(() => {
    let list = ALL_ASSETS.map(a => ({ ...a, isFavorite: favorites.includes(a.id) }));
    if (query) list = list.filter(a =>
      a.symbol.toLowerCase().includes(query.toLowerCase()) ||
      a.name.toLowerCase().includes(query.toLowerCase())
    );
    if (filters.onlyGainers) list = list.filter(a => a.change24h > 0);
    if (filters.category.length) list = list.filter(a => filters.category.includes(a.category ?? ''));
    list.sort((a, b) => {
      const dir = filters.order === 'desc' ? -1 : 1;
      if (filters.sort === 'change')  return dir * (a.change24h - b.change24h);
      if (filters.sort === 'price')   return dir * (a.price - b.price);
      if (filters.sort === 'name')    return dir * a.symbol.localeCompare(b.symbol);
      return dir * ((a.volume24h ?? 0) - (b.volume24h ?? 0));
    });
    return list;
  }, [query, filters, favorites]);

  const activeFilterCount = (filters.category.length > 0 ? 1 : 0) + (filters.onlyGainers ? 1 : 0) + (filters.sort !== 'volume' ? 1 : 0);

  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <MarketHeader />
      <SearchBar
        value={query}
        onChange={setQuery}
        onFilterOpen={() => setFiltersOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* View toggle */}
      <div className="flex items-center justify-between px-4 pb-2">
        <p className="text-xs text-charcoal-500">{filtered.length} assets</p>
        <div className="flex items-center gap-1 bg-midnight-800 rounded-xl p-1 border border-midnight-700">
          {(['list', 'grid'] as const).map(mode => (
            <button key={mode} onClick={() => setViewMode(mode)}
              className={`p-1.5 rounded-lg transition-all ${viewMode === mode ? 'bg-sage-500/20 text-sage-400' : 'text-charcoal-600 hover:text-charcoal-400'}`}>
              {mode === 'list' ? <LayoutList className="w-3.5 h-3.5" /> : <LayoutGrid className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      {/* Asset list/grid */}
      {viewMode === 'list' ? (
        <div className="divide-y divide-midnight-800/60">
          {filtered.map((asset, i) => (
            <AssetRow key={asset.id} asset={asset} rank={i + 1}
              onPress={a => router.push(`/asset/${a.id}`)}
              onFavoriteToggle={id => setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id])}
              showVolume />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4">
          {filtered.map(asset => (
            <AssetCard key={asset.id} asset={asset} onPress={a => router.push(`/asset/${a.id}`)} />
          ))}
        </div>
      )}

      <MarketFilters open={filtersOpen} onClose={() => setFiltersOpen(false)} filters={filters} onApply={setFilters} />
    </PageWrapper>
  );
}


================================================================
FILE: ./app/(tabs)/trade/page.tsx
================================================================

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


================================================================
FILE: ./app/(tabs)/wallet/page.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { WalletOverview } from '@/components/wallet/WalletOverview';
import { SpotWallet } from '@/components/wallet/SpotWallet';
import { TransactionHistory } from '@/components/wallet/TransactionHistory';
import { BottomSheet } from '@/components/shared/BottomSheet';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import type { NavTab } from '@/components/layout/BottomNav';

type WalletSection = 'spot' | 'history';

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState<NavTab>('wallet');
  const [section, setSection] = useState<WalletSection>('spot');
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);

  return (
    <PageWrapper activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="pb-6">
        {/* Wallet overview card */}
        <WalletOverview
          spotBalance={33_608.42}
          fundingBalance={9_404.80}
          pnl24h={1_284.30}
          onDeposit={() => setDepositOpen(true)}
          onWithdraw={() => setWithdrawOpen(true)}
          onTransfer={() => setTransferOpen(true)}
          onHistory={() => setSection('history')}
        />

        {/* Section tabs */}
        <div className="flex items-center gap-1 px-4 mt-4 mb-1">
          {(['spot', 'history'] as WalletSection[]).map(s => (
            <button key={s} onClick={() => setSection(s)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${section === s ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
              {s === 'spot' ? 'Spot Wallet' : 'History'}
            </button>
          ))}
        </div>

        {section === 'spot'    && <SpotWallet onAssetPress={id => console.log('Asset:', id)} />}
        {section === 'history' && <TransactionHistory />}
      </div>

      {/* Deposit Sheet */}
      <BottomSheet open={depositOpen} onClose={() => setDepositOpen(false)} title="Deposit Crypto">
        <div className="space-y-4 pb-4">
          <div className="p-4 rounded-2xl bg-midnight-800 border border-midnight-700 flex flex-col items-center gap-3">
            <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center">
              <div className="w-32 h-32 bg-charcoal-900 rounded-lg grid grid-cols-8 grid-rows-8 gap-px p-1">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`rounded-[1px] ${Math.random() > 0.5 ? 'bg-charcoal-900' : 'bg-white'}`} />
                ))}
              </div>
            </div>
            <p className="text-xs text-charcoal-500 text-center">Scan to get your deposit address</p>
          </div>
          <div className="flex items-center gap-2 bg-midnight-800 rounded-xl px-4 py-3 border border-midnight-700">
            <p className="flex-1 text-xs font-mono text-charcoal-400 truncate">0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984</p>
            <button className="text-xs text-azure-400 hover:text-azure-300 flex-shrink-0">Copy</button>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
            <p className="text-xs text-amber-400">⚠ Only send on ERC-20 network. Wrong network = lost funds.</p>
          </div>
        </div>
      </BottomSheet>

      {/* Withdraw Sheet */}
      <BottomSheet open={withdrawOpen} onClose={() => setWithdrawOpen(false)} title="Withdraw">
        <div className="space-y-4 pb-4">
          <Input label="Recipient Address" placeholder="0x..." />
          <Input label="Amount" type="number" placeholder="0.00" rightElement={<span className="text-xs text-charcoal-500">USDT</span>} />
          <div className="flex gap-1">
            {[25, 50, 75, 100].map(p => (
              <button key={p} className="flex-1 py-1.5 rounded-lg text-xs font-medium text-charcoal-500 bg-midnight-800 border border-midnight-700 hover:border-midnight-500 transition-all">{p}%</button>
            ))}
          </div>
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
            <p className="text-xs text-red-400">⚠ Verify address carefully. Transactions are irreversible.</p>
          </div>
          <Button variant="amber" fullWidth size="lg">Preview Withdrawal</Button>
        </div>
      </BottomSheet>

      {/* Transfer Sheet */}
      <BottomSheet open={transferOpen} onClose={() => setTransferOpen(false)} title="Internal Transfer">
        <div className="space-y-4 pb-4">
          <div className="flex gap-2">
            {(['Spot → Funding', 'Funding → Spot'] as const).map(d => (
              <button key={d} className="flex-1 py-2.5 rounded-xl text-xs font-medium border border-midnight-600 text-charcoal-400 hover:border-sage-500/40 hover:text-sage-400 transition-all">{d}</button>
            ))}
          </div>
          <Input label="Amount" type="number" placeholder="0.00" rightElement={<span className="text-xs text-charcoal-500">USDT</span>} />
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <span className="text-xs text-emerald-400">✓ Instant transfer · No fees</span>
          </div>
          <Button variant="primary" fullWidth size="lg">Confirm Transfer</Button>
        </div>
      </BottomSheet>
    </PageWrapper>
  );
}


================================================================
FILE: ./app/asset/[id]/page.tsx
================================================================

'use client';
import { useParams, useRouter } from 'next/navigation';
import { AssetDetailPage } from '@/components/markets/AssetDetailPage';
import type { Asset } from '@/components/home/AssetListItem';

const MOCK_ASSETS: Record<string, Asset> = {
  btc:  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',             iconBg: '#F7931A', iconText: '₿',  price: 67240,   fiatPrice: 67240,   change24h: 1.83,  category: 'crypto' },
  eth:  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',            iconBg: '#627EEA', iconText: 'Ξ',  price: 3518.90, fiatPrice: 3518.90, change24h: -0.72, category: 'crypto' },
  bnb:  { id: 'bnb',  symbol: 'BNB',  name: 'BNB Chain',           iconBg: '#F3BA2F', iconText: 'B',  price: 412.30,  fiatPrice: 412.30,  change24h: 2.14,  category: 'crypto' },
  reta: { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A', iconBg: '#10b981', iconText: 'RE', price: 2.847,   fiatPrice: 2.847,   change24h: 5.32,  category: 'estate' },
  gldt: { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',          iconBg: '#f59e0b', iconText: 'Au', price: 1924.6,  fiatPrice: 1924.6,  change24h: 0.91,  category: 'commodity' },
  tbnd: { id: 'tbnd', symbol: 'TBND', name: 'Treasury Bond Token', iconBg: '#3b82f6', iconText: 'TB', price: 98.24,   fiatPrice: 98.24,   change24h: -0.18, category: 'bond' },
  spx:  { id: 'spx',  symbol: 'SPX',  name: 'S&P 500 Token',       iconBg: '#8b5cf6', iconText: 'SP', price: 521.80,  fiatPrice: 521.80,  change24h: 0.54,  category: 'equity' },
  oilt: { id: 'oilt', symbol: 'OILT', name: 'Oil Futures Token',   iconBg: '#6b7280', iconText: 'OL', price: 78.35,   fiatPrice: 78.35,   change24h: -1.24, category: 'commodity' },
  artf: { id: 'artf', symbol: 'ARTF', name: 'Art NFT Fund',        iconBg: '#ec4899', iconText: 'AR', price: 145.20,  fiatPrice: 145.20,  change24h: 3.67,  category: 'equity' },
  crbn: { id: 'crbn', symbol: 'CRBN', name: 'Carbon Credits Token',iconBg: '#14b8a6', iconText: 'CC', price: 32.18,   fiatPrice: 32.18,   change24h: 7.44,  category: 'commodity' },
};

export default function AssetDetailRoute() {
  const params = useParams();
  const router = useRouter();
  const id     = (params?.id as string)?.toLowerCase() ?? '';
  const asset  = MOCK_ASSETS[id];

  if (!asset) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-charcoal-400 text-sm">Asset not found</p>
        <button onClick={() => router.back()} className="text-azure-400 text-sm underline">
          Go back
        </button>
      </div>
    );
  }

  return (
    <AssetDetailPage
      asset={asset}
      onBack={() => router.back()}
      onBuy={a  => console.log('Buy',  a.symbol)}
      onSell={a => console.log('Sell', a.symbol)}
      onSetAlert={a => console.log('Alert set for', a.symbol)}
    />
  );
}


================================================================
FILE: ./app/connect/page.tsx
================================================================

'use client';
import { useRouter } from 'next/navigation';
import { Wallet, ArrowRight } from 'lucide-react';

export default function ConnectPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-8">
      <div className="w-16 h-16 rounded-2xl bg-sage-500/20 border border-sage-500/30 flex items-center justify-center">
        <Wallet className="w-8 h-8 text-sage-400" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-charcoal-50 mb-2">Connect Wallet</h1>
        <p className="text-sm text-charcoal-500">Connect your wallet to start trading real-world assets on-chain.</p>
      </div>
      <button
        onClick={() => router.push('/(tabs)/home')}
        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-sage-500/20 border border-sage-500/40 text-sage-300 font-medium text-sm hover:bg-sage-500/30 transition-all active:scale-95"
      >
        Continue as Guest <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}


================================================================
FILE: ./app/globals.css
================================================================

@tailwind base;
@tailwind components;
@tailwind utilities;

/* ── CSS Custom Properties ── */
:root {
  --bg-primary: linear-gradient(135deg, #111827 0%, #0f1d2f 100%);
  --safe-area-top: env(safe-area-inset-top);
  --safe-area-bottom: env(safe-area-inset-bottom);
  --font-sans: var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: var(--font-mono), 'JetBrains Mono', monospace;
}

/* ── Base ── */
@layer base {
  *, *::before, *::after { box-sizing: border-box; }

  html {
    -webkit-tap-highlight-color: transparent;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-charcoal-900 text-charcoal-100;
    background: var(--bg-primary);
    min-height: 100vh;
    min-height: 100dvh;
    font-family: var(--font-sans);
    overscroll-behavior: none;
  }

  /* Hide scrollbars globally on mobile */
  ::-webkit-scrollbar { display: none; }
  * { scrollbar-width: none; -ms-overflow-style: none; }

  /* Focus styles */
  :focus-visible {
    outline: 2px solid theme('colors.azure.500');
    outline-offset: 2px;
  }
}

/* ── Components ── */
@layer components {
  .glass-card {
    background: linear-gradient(135deg, rgba(30, 51, 43, 0.3) 0%, rgba(15, 29, 47, 0.3) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(113, 156, 138, 0.2);
  }

  .glass-dark {
    background: rgba(15, 29, 47, 0.95);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }

  .hover-lift {
    @apply transition-transform duration-200 hover:-translate-y-0.5;
  }

  .active-press {
    @apply transition-transform duration-75 active:scale-95;
  }

  /* Safe area helpers */
  .safe-top    { padding-top: env(safe-area-inset-top); }
  .safe-bottom { padding-bottom: env(safe-area-inset-bottom); }

  /* Shimmer skeleton animation */
  .shimmer {
    background: linear-gradient(90deg,
      rgba(30, 41, 59, 0) 0%,
      rgba(30, 41, 59, 0.8) 50%,
      rgba(30, 41, 59, 0) 100%
    );
    background-size: 200% 100%;
    animation: shimmer 2s infinite linear;
  }
}

/* ── Utilities ── */
@layer utilities {
  .font-mono { font-family: var(--font-mono); }

  .text-balance { text-wrap: balance; }

  /* Numeric tabular figures for price columns */
  .tabular { font-variant-numeric: tabular-nums; }

  /* Touch target helper */
  .touch-target {
    min-width: 44px;
    min-height: 44px;
  }
}


================================================================
FILE: ./app/layout.tsx
================================================================

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/shared/ToastContainer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RWA Trading Platform',
  description: 'Trade real-world assets on-chain. No KYC. Instant settlement.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'RWA Trading',
  },
  icons: {
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#111827',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}


================================================================
FILE: ./app/page.tsx
================================================================

import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/home');
}


================================================================
FILE: ./components/alerts/AlertCard.tsx
================================================================



================================================================
FILE: ./components/alerts/CreateAlertModal.tsx
================================================================



================================================================
FILE: ./components/alerts/PriceAlerts.tsx
================================================================



================================================================
FILE: ./components/discover/Announcements.tsx
================================================================

'use client';
import React from 'react';
import { Megaphone, AlertCircle, Info } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

type AnnType = 'listing' | 'maintenance' | 'update';
type Priority = 'high' | 'medium' | 'low';

interface Announcement {
  id: string; title: string; body: string; type: AnnType;
  priority: Priority; date: string;
}

const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'New Listing: Carbon Credits Token (CRBN)', body: 'CRBN/USDT trading pairs will go live on March 10, 2026 at 12:00 UTC.', type: 'listing', priority: 'high', date: 'Mar 8, 2026' },
  { id: '2', title: 'Scheduled Maintenance — March 12', body: 'The platform will be unavailable from 02:00–04:00 UTC for infrastructure upgrades.', type: 'maintenance', priority: 'medium', date: 'Mar 7, 2026' },
  { id: '3', title: 'App Update v1.2.0 Available', body: 'New features: portfolio analytics, improved order book, and performance enhancements.', type: 'update', priority: 'low', date: 'Mar 6, 2026' },
];

const typeConfig: Record<AnnType, { icon: React.ReactNode; variant: 'success' | 'warning' | 'info' }> = {
  listing:     { icon: <Megaphone className="w-4 h-4" />,   variant: 'success' },
  maintenance: { icon: <AlertCircle className="w-4 h-4" />, variant: 'warning' },
  update:      { icon: <Info className="w-4 h-4" />,        variant: 'info' },
};

const priorityBorder: Record<Priority, string> = {
  high:   'border-l-4 border-l-emerald-500',
  medium: 'border-l-4 border-l-amber-500',
  low:    'border-l-4 border-l-midnight-600',
};

export const Announcements: React.FC = () => (
  <div className="space-y-3 px-4">
    {ANNOUNCEMENTS.map(ann => {
      const cfg = typeConfig[ann.type];
      return (
        <div key={ann.id} className={`p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 ${priorityBorder[ann.priority]}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`text-${cfg.variant === 'success' ? 'emerald' : cfg.variant === 'warning' ? 'amber' : 'azure'}-400`}>
                {cfg.icon}
              </div>
              <Badge variant={cfg.variant} size="sm">{ann.type.charAt(0).toUpperCase() + ann.type.slice(1)}</Badge>
            </div>
            <span className="text-[10px] text-charcoal-600">{ann.date}</span>
          </div>
          <p className="text-sm font-semibold text-charcoal-100 mb-1">{ann.title}</p>
          <p className="text-xs text-charcoal-500 leading-relaxed">{ann.body}</p>
        </div>
      );
    })}
  </div>
);
export default Announcements;


================================================================
FILE: ./components/discover/DiscoverContent.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { SearchBar } from '@/components/markets/SearchBar';
import { NewsArticles } from './NewsArticles';
import { MarketAnalysis } from './MarketAnalysis';
import { EducationContent } from './EducationContent';
import { Announcements } from './Announcements';

type DiscoverTab = 'news' | 'analysis' | 'education' | 'announcements';

const tabs: { id: DiscoverTab; label: string }[] = [
  { id: 'news',          label: 'News' },
  { id: 'analysis',      label: 'Analysis' },
  { id: 'education',     label: 'Learn' },
  { id: 'announcements', label: 'Updates' },
];

export const DiscoverContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DiscoverTab>('news');
  const [query, setQuery] = useState('');

  return (
    <div>
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-charcoal-50 mb-3">Discover</h1>
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search news, analysis…" />

      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pb-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={[
              'px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium transition-all flex-shrink-0',
              activeTab === tab.id
                ? 'bg-sage-500/20 text-sage-300 border border-sage-500/40'
                : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent',
            ].join(' ')}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'news'          && <NewsArticles />}
      {activeTab === 'analysis'      && <MarketAnalysis />}
      {activeTab === 'education'     && <EducationContent />}
      {activeTab === 'announcements' && <Announcements />}
    </div>
  );
};
export default DiscoverContent;


================================================================
FILE: ./components/discover/EducationContent.tsx
================================================================

'use client';
import React from 'react';
import { BookOpen, PlayCircle, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';
import { ProgressBar } from '@/components/shared/ProgressBar';

type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
type ContentType = 'course' | 'video' | 'guide';

interface Course {
  id: string; title: string; type: ContentType; difficulty: Difficulty;
  duration: string; lessons?: number; progress?: number; description: string;
}

const COURSES: Course[] = [
  { id: '1', title: 'Intro to Real-World Asset Tokenization', type: 'course', difficulty: 'Beginner', duration: '45 min', lessons: 8, progress: 62, description: 'Learn how physical assets are brought on-chain.' },
  { id: '2', title: 'How to Trade RWA Tokens Safely', type: 'video', difficulty: 'Beginner', duration: '12 min', description: 'A walkthrough of order types, slippage, and risk management.' },
  { id: '3', title: 'DeFi Yield Strategies for RWA Holders', type: 'guide', difficulty: 'Intermediate', duration: '20 min', description: 'Stake, farm, and lend your RWA tokens for maximum yield.' },
  { id: '4', title: 'Advanced On-Chain Analysis for RWA Markets', type: 'course', difficulty: 'Advanced', duration: '2h', lessons: 14, description: 'On-chain metrics, liquidity analysis, and alpha generation.' },
];

const typeIcon: Record<ContentType, React.ReactNode> = {
  course: <GraduationCap className="w-4 h-4" />,
  video:  <PlayCircle className="w-4 h-4" />,
  guide:  <BookOpen className="w-4 h-4" />,
};

const diffVariant: Record<Difficulty, 'success' | 'warning' | 'danger'> = {
  Beginner: 'success', Intermediate: 'warning', Advanced: 'danger',
};

export const EducationContent: React.FC = () => (
  <div className="space-y-3 px-4">
    {COURSES.map(course => (
      <div key={course.id} className="p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.99]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sage-500/20 text-sage-400 flex items-center justify-center">
              {typeIcon[course.type]}
            </div>
            <Badge variant={diffVariant[course.difficulty]} size="sm">{course.difficulty}</Badge>
          </div>
          <span className="text-xs text-charcoal-600">{course.duration}{course.lessons ? ` · ${course.lessons} lessons` : ''}</span>
        </div>
        <p className="text-sm font-semibold text-charcoal-100 mb-1">{course.title}</p>
        <p className="text-xs text-charcoal-500 mb-3">{course.description}</p>
        {course.progress !== undefined && (
          <div>
            <div className="flex justify-between text-[10px] text-charcoal-600 mb-1">
              <span>Progress</span><span>{course.progress}%</span>
            </div>
            <ProgressBar value={course.progress} color="sage" size="xs" />
          </div>
        )}
      </div>
    ))}
  </div>
);
export default EducationContent;


================================================================
FILE: ./components/discover/MarketAnalysis.tsx
================================================================

'use client';
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

type Sentiment = 'bullish' | 'bearish' | 'neutral';

interface Analysis {
  id: string; title: string; analyst: string; firm: string;
  sentiment: Sentiment; assets: string[]; timeAgo: string; summary: string;
}

const ANALYSES: Analysis[] = [
  { id: '1', title: 'RWA Tokens Poised for Breakout as TradFi Adoption Accelerates', analyst: 'Sarah Chen', firm: 'BlockCapital', sentiment: 'bullish', assets: ['RETA', 'GLDT'], timeAgo: '3h ago', summary: 'On-chain activity and institutional flows suggest a significant price re-rating is imminent.' },
  { id: '2', title: 'Oil Futures Headwinds — Demand Destruction Risk Elevated', analyst: 'Marcus Webb', firm: 'ChainAlpha', sentiment: 'bearish', assets: ['OILT'], timeAgo: '5h ago', summary: 'Macroeconomic slowdown signals point to reduced energy demand over the next quarter.' },
  { id: '3', title: 'Treasury Bonds Stable Amid Rate Uncertainty', analyst: 'Priya Nair', firm: 'DeFi Research', sentiment: 'neutral', assets: ['TBND'], timeAgo: '1d ago', summary: 'Bond token prices are likely to remain range-bound until the next Fed decision.' },
];

const sentimentConfig: Record<Sentiment, { icon: React.ReactNode; badge: 'success' | 'danger' | 'default'; label: string }> = {
  bullish: { icon: <TrendingUp className="w-4 h-4 text-emerald-400" />, badge: 'success', label: 'Bullish' },
  bearish: { icon: <TrendingDown className="w-4 h-4 text-red-400" />,   badge: 'danger',  label: 'Bearish' },
  neutral: { icon: <Minus className="w-4 h-4 text-charcoal-400" />,     badge: 'default', label: 'Neutral' },
};

export const MarketAnalysis: React.FC = () => (
  <div className="space-y-3 px-4">
    {ANALYSES.map(a => {
      const cfg = sentimentConfig[a.sentiment];
      return (
        <div key={a.id} className="p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.99]">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5">
              {cfg.icon}
              <Badge variant={cfg.badge} size="sm">{cfg.label}</Badge>
            </div>
            <span className="text-[10px] text-charcoal-600 flex-shrink-0">{a.timeAgo}</span>
          </div>
          <p className="text-sm font-semibold text-charcoal-100 leading-snug mb-1">{a.title}</p>
          <p className="text-xs text-charcoal-500 leading-relaxed mb-3">{a.summary}</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-charcoal-300">{a.analyst}</p>
              <p className="text-[10px] text-charcoal-600">{a.firm}</p>
            </div>
            <div className="flex gap-1">
              {a.assets.map(asset => <Badge key={asset} variant="sage" size="sm">{asset}</Badge>)}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
export default MarketAnalysis;


================================================================
FILE: ./components/discover/NewsArticles.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Bookmark, Clock, Share2 } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface Article {
  id: string; title: string; summary: string; source: string;
  timeAgo: string; category: string; bookmarked: boolean; featured: boolean;
}

const ARTICLES: Article[] = [
  { id: '1', title: 'Real estate tokenization hits $5B milestone as institutional adoption surges', summary: 'Major asset managers are turning to blockchain rails to unlock liquidity in previously illiquid markets.', source: 'CoinDesk', timeAgo: '2h ago', category: 'RWA', bookmarked: false, featured: true },
  { id: '2', title: 'Gold-backed tokens see record volume amid inflation fears', summary: 'On-chain gold trading surpassed traditional ETF flows for the first time this quarter.', source: 'Bloomberg', timeAgo: '4h ago', category: 'Commodities', bookmarked: true, featured: false },
  { id: '3', title: 'Treasury bond tokens offer new yield opportunities for DeFi protocols', summary: 'Integration with lending protocols creates novel fixed-income strategies on-chain.', source: 'The Block', timeAgo: '6h ago', category: 'Bonds', bookmarked: false, featured: false },
  { id: '4', title: 'Carbon credit tokenization enables transparent ESG investing', summary: 'Blockchain verification solves the double-counting problem that has plagued carbon markets.', source: 'Reuters', timeAgo: '1d ago', category: 'ESG', bookmarked: false, featured: false },
];

export const NewsArticles: React.FC = () => {
  const [articles, setArticles] = useState(ARTICLES);
  const toggle = (id: string) => setArticles(a => a.map(x => x.id === id ? { ...x, bookmarked: !x.bookmarked } : x));

  const featured = articles.find(a => a.featured);
  const rest = articles.filter(a => !a.featured);

  return (
    <div className="space-y-3 px-4">
      {/* Featured */}
      {featured && (
        <div className="rounded-2xl bg-midnight-800/80 border border-midnight-700 overflow-hidden">
          <div className="h-36 bg-gradient-to-br from-sage-900/60 to-midnight-900 flex items-end p-4">
            <Badge variant="sage" size="sm">{featured.category}</Badge>
          </div>
          <div className="p-4">
            <p className="text-sm font-bold text-charcoal-100 leading-snug mb-1">{featured.title}</p>
            <p className="text-xs text-charcoal-500 leading-relaxed mb-3">{featured.summary}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-charcoal-600">
                <Clock className="w-3 h-3" />{featured.source} · {featured.timeAgo}
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggle(featured.id)} className="text-charcoal-500 hover:text-charcoal-300 transition-colors">
                  <Bookmark className={`w-4 h-4 ${featured.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
                <button className="text-charcoal-500 hover:text-charcoal-300 transition-colors"><Share2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rest */}
      {rest.map(article => (
        <div key={article.id} className="flex gap-3 py-3 border-b border-midnight-800">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-midnight-700 to-midnight-800 border border-midnight-700 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <Badge variant="default" size="sm">{article.category}</Badge>
            </div>
            <p className="text-xs font-semibold text-charcoal-200 leading-snug line-clamp-2">{article.title}</p>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[10px] text-charcoal-600">{article.source} · {article.timeAgo}</span>
              <button onClick={() => toggle(article.id)} className="text-charcoal-600 hover:text-charcoal-400 transition-colors">
                <Bookmark className={`w-3.5 h-3.5 ${article.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default NewsArticles;


================================================================
FILE: ./components/home/AssetList.tsx
================================================================

'use client';
import React, { useState, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { AssetListItem, Asset } from './AssetListItem';
import { CategoryTabs, CategoryTab } from './CategoryTabs';
import { EmptyState } from '@/components/shared/EmptyState';
import { Star } from 'lucide-react';

const MOCK_ASSETS: Asset[] = [
  { id: 'bnb',  symbol: 'BNB',  name: 'BNB Chain',           iconBg: '#F3BA2F', iconText: 'B',  price: 412.30, fiatPrice: 412.30, change24h: 2.14,  category: 'crypto' },
  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',             iconBg: '#F7931A', iconText: '₿',  price: 67240,  fiatPrice: 67240,  change24h: 1.83,  category: 'crypto' },
  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',            iconBg: '#627EEA', iconText: 'Ξ',  price: 3518.90,fiatPrice: 3518.90,change24h: -0.72, category: 'crypto' },
  { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A', iconBg: '#10b981', iconText: 'RE', price: 2.847,  fiatPrice: 2.847,  change24h: 5.32,  category: 'estate' },
  { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',          iconBg: '#f59e0b', iconText: 'Au', price: 1924.6, fiatPrice: 1924.6, change24h: 0.91,  category: 'commodity' },
  { id: 'tbnd', symbol: 'TBND', name: 'Treasury Bond Token', iconBg: '#3b82f6', iconText: 'TB', price: 98.24,  fiatPrice: 98.24,  change24h: -0.18, category: 'bond' },
  { id: 'spx',  symbol: 'SPX',  name: 'S&P 500 Token',       iconBg: '#8b5cf6', iconText: 'SP', price: 521.80, fiatPrice: 521.80, change24h: 0.54,  category: 'equity' },
  { id: 'oilt', symbol: 'OILT', name: 'Oil Futures Token',   iconBg: '#6b7280', iconText: 'OL', price: 78.35,  fiatPrice: 78.35,  change24h: -1.24, category: 'commodity' },
  { id: 'artf', symbol: 'ARTF', name: 'Art NFT Fund',        iconBg: '#ec4899', iconText: 'AR', price: 145.20, fiatPrice: 145.20, change24h: 3.67,  category: 'equity' },
  { id: 'crbn', symbol: 'CRBN', name: 'Carbon Credits Token',iconBg: '#14b8a6', iconText: 'CC', price: 32.18,  fiatPrice: 32.18,  change24h: 7.44,  category: 'commodity' },
];

interface AssetListProps {
  onAssetPress: (asset: Asset) => void;
  onViewAll: () => void;
}

export const AssetList: React.FC<AssetListProps> = ({ onAssetPress, onViewAll }) => {
  const [activeTab, setActiveTab] = useState<CategoryTab>('hot');
  const [favorites, setFavorites] = useState<string[]>(['btc', 'reta']);

  const assetsWithFav = useMemo(() =>
    MOCK_ASSETS.map(a => ({ ...a, isFavorite: favorites.includes(a.id) })),
    [favorites]
  );

  const filtered = useMemo(() => {
    switch (activeTab) {
      case 'favorites': return assetsWithFav.filter(a => a.isFavorite);
      case 'hot':       return [...assetsWithFav].sort((a, b) => b.change24h - a.change24h);
      case 'gainers':   return assetsWithFav.filter(a => a.change24h > 0).sort((a, b) => b.change24h - a.change24h);
      case 'crypto':    return assetsWithFav.filter(a => a.category === 'crypto');
      case 'alpha':     return assetsWithFav.filter(a => Math.abs(a.change24h) > 3);
      case 'new':       return assetsWithFav.slice(-4);
      case 'futures':   return assetsWithFav.filter(a => ['oilt', 'gldt'].includes(a.id));
      default:          return assetsWithFav;
    }
  }, [activeTab, assetsWithFav]);

  const toggleFavorite = (id: string) => {
    setFavorites(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]);
  };

  return (
    <div className="mt-2">
      {/* Category Tabs */}
      <CategoryTabs active={activeTab} onChange={setActiveTab} />

      {/* Section header */}
      <div className="flex items-center justify-between px-4 mt-4 mb-2">
        <h3 className="text-xs text-charcoal-500 uppercase tracking-widest font-medium">
          {activeTab === 'favorites' ? 'Your Favorites' : 'Trending Assets'}
        </h3>
        <button
          onClick={onViewAll}
          className="flex items-center gap-0.5 text-xs text-azure-400 hover:text-azure-300 transition-colors"
        >
          View All <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {/* Asset rows */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Star className="w-7 h-7" />}
          title="No favorites yet"
          description="Tap the star next to any asset to add it here."
          className="py-10"
        />
      ) : (
        <div className="divide-y divide-midnight-800/60">
          {filtered.map(asset => (
            <AssetListItem
              key={asset.id}
              asset={asset}
              onPress={onAssetPress}
              onFavoriteToggle={toggleFavorite}
            />
          ))}
        </div>
      )}

      {/* Fade gradient at bottom */}
      <div className="h-8 bg-gradient-to-t from-charcoal-900/60 to-transparent pointer-events-none" />
    </div>
  );
};

export default AssetList;


================================================================
FILE: ./components/home/AssetListItem.tsx
================================================================

'use client';
import React from 'react';
import { Star } from 'lucide-react';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  iconBg: string;
  iconText: string;
  price: number;
  fiatPrice: number;
  change24h: number;
  volume24h?: number;
  isFavorite?: boolean;
  category?: 'crypto' | 'estate' | 'commodity' | 'bond' | 'equity';
}

interface AssetListItemProps {
  asset: Asset;
  onPress: (asset: Asset) => void;
  onFavoriteToggle: (id: string) => void;
  currency?: string;
}

const fmt = (n: number, d = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);

const fmtPrice = (n: number) => {
  if (n >= 1000) return fmt(n, 2);
  if (n >= 1) return fmt(n, 4);
  return fmt(n, 6);
};

export const AssetListItem: React.FC<AssetListItemProps> = ({
  asset, onPress, onFavoriteToggle, currency = 'USD',
}) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 active:bg-midnight-800/60 transition-colors duration-150 cursor-pointer"
      onClick={() => onPress(asset)}
    >
      {/* Favorite star */}
      <button
        className="flex-shrink-0 w-5 h-5 flex items-center justify-center"
        onClick={e => { e.stopPropagation(); onFavoriteToggle(asset.id); }}
        aria-label={asset.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Star
          className={`w-4 h-4 transition-colors duration-200 ${
            asset.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-charcoal-700 hover:text-charcoal-500'
          }`}
        />
      </button>

      {/* Asset icon */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
        style={{ background: asset.iconBg }}
      >
        {asset.iconText}
      </div>

      {/* Symbol + name */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100 leading-tight">{asset.symbol}</p>
        <p className="text-xs text-charcoal-600 truncate">{asset.name}</p>
      </div>

      {/* Price + change */}
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-semibold text-charcoal-100 font-mono">${fmtPrice(asset.price)}</p>
        <span
          className={`text-xs font-medium px-1.5 py-0.5 rounded-md ${
            isPositive
              ? 'text-emerald-400 bg-emerald-500/10'
              : 'text-red-400 bg-red-500/10'
          }`}
        >
          {isPositive ? '+' : ''}{fmt(asset.change24h)}%
        </span>
      </div>
    </div>
  );
};

export default AssetListItem;


================================================================
FILE: ./components/home/BalanceCard.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Eye, EyeOff, ChevronDown, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { Button } from '@/components/shared/Button';
import { Badge } from '@/components/shared/Badge';

interface BalanceCardProps {
  totalBalance: number;
  fiatEquivalent: number;
  pnl24h: number;
  pnl24hPercent: number;
  currency?: string;
  onAddFunds: () => void;
  onExpandBalance: () => void;
  isConnected?: boolean;
}

const fmt = (n: number, decimals = 2) =>
  new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

export const BalanceCard: React.FC<BalanceCardProps> = ({
  totalBalance,
  fiatEquivalent,
  pnl24h,
  pnl24hPercent,
  currency = 'USD',
  onAddFunds,
  onExpandBalance,
  isConnected = true,
}) => {
  const [visible, setVisible] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const isProfit = pnl24h >= 0;

  const mask = (val: string) => visible ? val : '••••••';

  const handleExpand = () => {
    setExpanded(e => !e);
    onExpandBalance();
  };

  return (
    <div
      className="mx-4 mt-4 rounded-3xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(30,51,43,0.6) 0%, rgba(15,29,47,0.7) 100%)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(113,156,138,0.25)',
        boxShadow: '0 0 40px rgba(113,156,138,0.08), 0 20px 40px rgba(0,0,0,0.3)',
      }}
    >
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-sage-500/50 to-transparent" />

      <div className="px-5 pt-5 pb-6">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {/* Status dot */}
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sage-500" />
            </span>
            <span className="text-xs text-charcoal-500 font-medium uppercase tracking-widest">
              {isConnected ? 'Portfolio' : 'Not Connected'}
            </span>
          </div>

          {/* Visibility toggle */}
          <button
            onClick={() => setVisible(v => !v)}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-charcoal-500 hover:text-charcoal-300 hover:bg-midnight-800/60 transition-all"
            aria-label={visible ? 'Hide balance' : 'Show balance'}
          >
            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        {/* Balance */}
        <div className="mb-1">
          <p className="text-xs text-charcoal-500 mb-1 uppercase tracking-wider">Total Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-charcoal-50 tracking-tight font-mono">
              {mask(`${fmt(totalBalance, 4)}`)}
            </span>
            <span className="text-sm text-charcoal-500 font-medium">USDT</span>
          </div>
          <p className="text-sm text-charcoal-500 mt-1">
            ≈ {currency} {mask(fmt(fiatEquivalent))}
          </p>
        </div>

        {/* PNL row */}
        <button
          onClick={handleExpand}
          className="flex items-center gap-2 mt-3 group"
        >
          <Badge variant={isProfit ? 'success' : 'danger'} size="sm">
            <span className="flex items-center gap-1">
              {isProfit
                ? <TrendingUp className="w-3 h-3" />
                : <TrendingDown className="w-3 h-3" />}
              {isProfit ? '+' : ''}{mask(fmt(pnl24hPercent))}%
            </span>
          </Badge>
          <span className={`text-xs font-medium ${isProfit ? 'text-emerald-400' : 'text-red-400'}`}>
            {isProfit ? '+' : ''}{mask(`${fmt(pnl24h)}`)} USDT (24h)
          </span>
          <ChevronDown className={`w-3.5 h-3.5 text-charcoal-600 transition-transform duration-200 group-hover:text-charcoal-400 ${expanded ? 'rotate-180' : ''}`} />
        </button>

        {/* Expanded breakdown */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-midnight-700/60 grid grid-cols-2 gap-3 animate-fade-in">
            {[
              { label: 'Spot Wallet',    value: mask(fmt(totalBalance * 0.72, 4)), sub: 'USDT' },
              { label: 'Funding Wallet', value: mask(fmt(totalBalance * 0.28, 4)), sub: 'USDT' },
              { label: '7d PNL',         value: mask(`${isProfit ? '+' : ''}${fmt(pnl24h * 3.2)}`), sub: 'USDT', color: isProfit ? 'text-emerald-400' : 'text-red-400' },
              { label: '30d PNL',        value: mask(`${isProfit ? '+' : ''}${fmt(pnl24h * 11.4)}`), sub: 'USDT', color: isProfit ? 'text-emerald-400' : 'text-red-400' },
            ].map(item => (
              <div key={item.label} className="bg-midnight-800/50 rounded-xl px-3 py-2.5">
                <p className="text-xs text-charcoal-500 mb-1">{item.label}</p>
                <p className={`text-sm font-semibold font-mono ${item.color || 'text-charcoal-100'}`}>
                  {item.value} <span className="text-xs font-normal text-charcoal-600">{item.sub}</span>
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Add Funds CTA */}
        <div className="mt-5">
          <Button
            variant="amber"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={onAddFunds}
            className="px-6"
          >
            Add Funds
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;


================================================================
FILE: ./components/home/CategoryTabs.tsx
================================================================

'use client';
import React, { useRef } from 'react';
import { Star, Flame, Zap, Sparkles, TrendingUp, Bitcoin, BarChart2 } from 'lucide-react';

export type CategoryTab = 'favorites' | 'hot' | 'alpha' | 'new' | 'gainers' | 'crypto' | 'futures';

interface Tab {
  id: CategoryTab;
  label: string;
  icon?: React.ReactNode;
  badge?: number;
}

const tabs: Tab[] = [
  { id: 'favorites', label: 'Favorites', icon: <Star className="w-3 h-3" /> },
  { id: 'hot',       label: 'Hot',       icon: <Flame className="w-3 h-3" /> },
  { id: 'alpha',     label: 'Alpha',     icon: <Zap className="w-3 h-3" /> },
  { id: 'new',       label: 'New',       icon: <Sparkles className="w-3 h-3" />, badge: 4 },
  { id: 'gainers',   label: 'Gainers',   icon: <TrendingUp className="w-3 h-3" /> },
  { id: 'crypto',    label: 'Crypto',    icon: <Bitcoin className="w-3 h-3" /> },
  { id: 'futures',   label: 'Futures',   icon: <BarChart2 className="w-3 h-3" /> },
];

interface CategoryTabsProps {
  active: CategoryTab;
  onChange: (tab: CategoryTab) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ active, onChange }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="mt-5">
      <div
        ref={scrollRef}
        className="flex items-center gap-2 px-4 overflow-x-auto scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {tabs.map(tab => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={[
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium',
                'transition-all duration-200 flex-shrink-0 relative',
                isActive
                  ? 'bg-sage-500/20 text-sage-300 border border-sage-500/40'
                  : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent hover:border-midnight-600',
              ].join(' ')}
            >
              {tab.icon && (
                <span className={isActive ? 'text-sage-400' : 'text-charcoal-600'}>
                  {tab.icon}
                </span>
              )}
              {tab.label}
              {tab.badge !== undefined && (
                <span className="ml-0.5 min-w-[16px] h-4 px-1 bg-sage-500/30 text-sage-300 rounded-full text-[9px] font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {/* Bottom border */}
      <div className="mt-3 mx-4 h-px bg-midnight-700/60" />
    </div>
  );
};

export default CategoryTabs;


================================================================
FILE: ./components/home/PromoBanner.tsx
================================================================

'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { X, Zap, Star, Gift } from 'lucide-react';
import { Button } from '@/components/shared/Button';

interface Promo {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  gradient: string;
  borderColor: string;
  cta: string;
}

const promos: Promo[] = [
  {
    id: 'staking',
    icon: <Zap className="w-8 h-8 text-violet-300" />,
    title: 'Earn up to 18% APY',
    subtitle: 'Stake RWA tokens and earn passive rewards every day.',
    gradient: 'from-violet-900/60 to-midnight-900/80',
    borderColor: 'border-violet-500/30',
    cta: 'Start Earning',
  },
  {
    id: 'referral',
    icon: <Star className="w-8 h-8 text-amber-300" />,
    title: 'Refer & Earn 30%',
    subtitle: 'Invite friends and earn 30% of their trading fees forever.',
    gradient: 'from-amber-900/40 to-midnight-900/80',
    borderColor: 'border-amber-500/30',
    cta: 'Get Referral Link',
  },
  {
    id: 'bonus',
    icon: <Gift className="w-8 h-8 text-sage-300" />,
    title: '$100 Welcome Bonus',
    subtitle: 'Deposit $500+ and receive a $100 trading credit instantly.',
    gradient: 'from-sage-900/60 to-midnight-900/80',
    borderColor: 'border-sage-500/30',
    cta: 'Claim Bonus',
  },
];

interface PromoBannerProps {
  onJoin: (promoId: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onJoin }) => {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visible = promos.filter(p => !dismissed.includes(p.id));

  const advance = useCallback(() => {
    setCurrent(c => (c + 1) % (visible.length || 1));
  }, [visible.length]);

  useEffect(() => {
    if (visible.length <= 1) return;
    const t = setInterval(advance, 5000);
    return () => clearInterval(t);
  }, [advance, visible.length]);

  if (visible.length === 0) return null;

  const promo = visible[current % visible.length];

  const dismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissed(d => [...d, promo.id]);
    setCurrent(c => Math.max(0, c - 1));
  };

  return (
    <div className="px-4 mt-4">
      {/* Banner card */}
      <div
        className={`relative rounded-2xl overflow-hidden border ${promo.borderColor} cursor-pointer active:scale-[0.98] transition-all duration-200`}
        style={{ background: `linear-gradient(135deg, ${promo.gradient.replace('from-', '').replace('to-', '')})` }}
        onClick={() => onJoin(promo.id)}
      >
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />

        <div className="relative flex items-center gap-4 px-4 py-4">
          {/* Icon */}
          <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/10">
            {promo.icon}
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-charcoal-50 leading-tight">{promo.title}</p>
            <p className="text-xs text-charcoal-400 mt-0.5 leading-relaxed line-clamp-2">{promo.subtitle}</p>
          </div>

          {/* CTA */}
          <div className="flex-shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={e => { e.stopPropagation(); onJoin(promo.id); }}
              className="text-xs whitespace-nowrap"
            >
              {promo.cta}
            </Button>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={dismiss}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-black/30 text-charcoal-400 hover:text-charcoal-100 transition-colors z-10"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Carousel dots */}
        {visible.length > 1 && (
          <div className="flex justify-center gap-1.5 pb-3">
            {visible.map((_, i) => (
              <button
                key={i}
                onClick={e => { e.stopPropagation(); setCurrent(i); }}
                className={`rounded-full transition-all duration-300 ${
                  i === current % visible.length
                    ? 'w-4 h-1.5 bg-charcoal-100'
                    : 'w-1.5 h-1.5 bg-charcoal-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PromoBanner;


================================================================
FILE: ./components/home/QuickActions.tsx
================================================================

'use client';
import React from 'react';
import { Gift, Users, TrendingUp, ArrowDownLeft, LayoutGrid } from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  bg: string;
  iconColor: string;
  glow: string;
}

const actions: QuickAction[] = [
  {
    id: 'rewards',
    label: 'Rewards Hub',
    icon: <Gift className="w-5 h-5" />,
    bg: 'rgba(139,92,246,0.15)',
    iconColor: 'text-violet-400',
    glow: 'hover:shadow-[0_0_16px_rgba(139,92,246,0.25)]',
  },
  {
    id: 'referral',
    label: 'Referral',
    icon: <Users className="w-5 h-5" />,
    bg: 'rgba(59,130,246,0.15)',
    iconColor: 'text-azure-400',
    glow: 'hover:shadow-[0_0_16px_rgba(59,130,246,0.25)]',
  },
  {
    id: 'earn',
    label: 'Earn',
    icon: <TrendingUp className="w-5 h-5" />,
    bg: 'rgba(16,185,129,0.15)',
    iconColor: 'text-emerald-400',
    glow: 'hover:shadow-[0_0_16px_rgba(16,185,129,0.25)]',
  },
  {
    id: 'deposit',
    label: 'Deposit',
    icon: <ArrowDownLeft className="w-5 h-5" />,
    bg: 'rgba(245,158,11,0.15)',
    iconColor: 'text-amber-400',
    glow: 'hover:shadow-[0_0_16px_rgba(245,158,11,0.25)]',
  },
  {
    id: 'more',
    label: 'More',
    icon: <LayoutGrid className="w-5 h-5" />,
    bg: 'rgba(113,156,138,0.15)',
    iconColor: 'text-sage-400',
    glow: 'hover:shadow-[0_0_16px_rgba(113,156,138,0.25)]',
  },
];

interface QuickActionsProps {
  onAction: (id: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onAction }) => (
  <div className="px-4 mt-5">
    <div className="flex items-center justify-between">
      {actions.map(action => (
        <button
          key={action.id}
          onClick={() => onAction(action.id)}
          className={`flex flex-col items-center gap-2 active:scale-90 transition-all duration-200 ${action.glow}`}
        >
          {/* Icon container */}
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 transition-all duration-200 ${action.iconColor}`}
            style={{ background: action.bg }}
          >
            {action.icon}
          </div>
          {/* Label */}
          <span className="text-[10px] text-charcoal-500 font-medium text-center leading-tight max-w-[52px]">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  </div>
);

export default QuickActions;


================================================================
FILE: ./components/home/TrendingTabs.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

type TrendFilter = 'gainers' | 'losers';

interface TrendAsset {
  symbol: string;
  change: number;
  price: string;
}

const gainers: TrendAsset[] = [
  { symbol: 'CRBN', change: 7.44,  price: '$32.18' },
  { symbol: 'ARTF', change: 3.67,  price: '$145.20' },
  { symbol: 'RETA', change: 5.32,  price: '$2.85' },
];

const losers: TrendAsset[] = [
  { symbol: 'OILT', change: -1.24, price: '$78.35' },
  { symbol: 'ETH',  change: -0.72, price: '$3,518' },
  { symbol: 'TBND', change: -0.18, price: '$98.24' },
];

export const TrendingTabs: React.FC = () => {
  const [filter, setFilter] = useState<TrendFilter>('gainers');
  const items = filter === 'gainers' ? gainers : losers;

  return (
    <div className="px-4 mt-5">
      {/* Toggle */}
      <div className="flex items-center gap-2 mb-3">
        {(['gainers', 'losers'] as TrendFilter[]).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={[
              'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200',
              filter === f
                ? f === 'gainers'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'text-charcoal-500 border border-transparent hover:border-midnight-600',
            ].join(' ')}
          >
            {f === 'gainers'
              ? <TrendingUp className="w-3 h-3" />
              : <TrendingDown className="w-3 h-3" />}
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Mini list */}
      <div className="space-y-2">
        {items.map(item => (
          <div
            key={item.symbol}
            className="flex items-center justify-between bg-midnight-800/50 rounded-xl px-3 py-2.5 border border-midnight-700/50 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.98]"
          >
            <span className="text-sm font-semibold text-charcoal-100">{item.symbol}</span>
            <span className="text-xs text-charcoal-500 font-mono">{item.price}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-lg ${
              item.change >= 0
                ? 'text-emerald-400 bg-emerald-500/10'
                : 'text-red-400 bg-red-500/10'
            }`}>
              {item.change >= 0 ? '+' : ''}{item.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTabs;


================================================================
FILE: ./components/layout/BottomNav.tsx
================================================================

'use client';
import React from 'react';
import { Home, TrendingUp, ArrowRightLeft, Compass, Wallet } from 'lucide-react';

export type NavTab = 'home' | 'markets' | 'trade' | 'discover' | 'wallet';

interface NavItem {
  id: NavTab;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'home',     label: 'Home',     icon: <Home className="w-5 h-5" /> },
  { id: 'markets',  label: 'Markets',  icon: <TrendingUp className="w-5 h-5" /> },
  { id: 'trade',    label: 'Trade',    icon: <ArrowRightLeft className="w-5 h-5" /> },
  { id: 'discover', label: 'Discover', icon: <Compass className="w-5 h-5" /> },
  { id: 'wallet',   label: 'Wallet',   icon: <Wallet className="w-5 h-5" /> },
];

interface BottomNavProps {
  active: NavTab;
  onChange: (tab: NavTab) => void;
  badges?: Partial<Record<NavTab, number>>;
}

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange, badges = {} }) => (
  <nav
    className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch border-t border-midnight-700/60"
    style={{
      height: 'calc(80px + env(safe-area-inset-bottom))',
      background: 'rgba(15, 29, 47, 0.95)',
      backdropFilter: 'blur(20px)',
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}
  >
    {navItems.map(item => {
      const isActive = item.id === active;
      const badgeCount = badges[item.id] ?? 0;

      return (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={[
            'relative flex-1 flex flex-col items-center justify-center gap-1 pt-2',
            'transition-all duration-200 active:scale-95',
          ].join(' ')}
          aria-label={item.label}
          aria-current={isActive ? 'page' : undefined}
        >
          {/* Active indicator bar */}
          <span
            className={[
              'absolute top-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300',
              isActive ? 'w-8 bg-gradient-to-r from-sage-400 to-sage-600 shadow-glow-sage' : 'w-0 bg-transparent',
            ].join(' ')}
          />

          {/* Icon + badge */}
          <span className="relative">
            <span className={isActive ? 'text-sage-400' : 'text-charcoal-500'}>
              {item.icon}
            </span>
            {badgeCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center leading-none">
                {badgeCount > 99 ? '99+' : badgeCount}
              </span>
            )}
          </span>

          {/* Label */}
          <span className={[
            'text-[10px] font-medium tracking-wide transition-colors duration-200',
            isActive ? 'text-sage-400' : 'text-charcoal-600',
          ].join(' ')}>
            {item.label}
          </span>
        </button>
      );
    })}
  </nav>
);

export default BottomNav;


================================================================
FILE: ./components/layout/Header.tsx
================================================================

'use client';
import React, { useState } from 'react';
import {
  Menu, Headphones, ScanLine, Bell,
  ArrowLeftRight, Wallet,
} from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface HeaderProps {
  onMenuOpen: () => void;
  onSupportOpen: () => void;
  onScanOpen: () => void;
  onNotificationsOpen: () => void;
  unreadCount?: number;
  activeTab?: 'exchange' | 'wallet';
  onTabChange?: (tab: 'exchange' | 'wallet') => void;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuOpen,
  onSupportOpen,
  onScanOpen,
  onNotificationsOpen,
  unreadCount = 0,
  activeTab = 'exchange',
  onTabChange,
}) => {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 border-b border-midnight-700/60"
      style={{
        height: '64px',
        background: 'rgba(17, 24, 39, 0.92)',
        backdropFilter: 'blur(20px)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      {/* ── Left: Hamburger ── */}
      <button
        onClick={onMenuOpen}
        className="w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── Center: Exchange / Wallet tab switcher ── */}
      <div className="flex items-center gap-1 bg-midnight-800/80 rounded-full p-1 border border-midnight-700">
        <TabPill
          active={activeTab === 'exchange'}
          onClick={() => onTabChange?.('exchange')}
          icon={<ArrowLeftRight className="w-3.5 h-3.5" />}
          label="Exchange"
        />
        <TabPill
          active={activeTab === 'wallet'}
          onClick={() => onTabChange?.('wallet')}
          icon={<Wallet className="w-3.5 h-3.5" />}
          label="Wallet"
        />
      </div>

      {/* ── Right: action buttons ── */}
      <div className="flex items-center gap-1">
        <IconButton onClick={onSupportOpen} label="Support">
          <Headphones className="w-4.5 h-4.5" />
        </IconButton>

        <IconButton onClick={onScanOpen} label="Scan QR">
          <ScanLine className="w-4.5 h-4.5" />
        </IconButton>

        {/* Notifications with badge */}
        <button
          onClick={onNotificationsOpen}
          className="relative w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
          aria-label="Notifications"
        >
          <Bell className="w-4.5 h-4.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-charcoal-900" />
          )}
        </button>
      </div>
    </header>
  );
};

/* ── Sub-components ── */
const TabPill: React.FC<{
  active: boolean; onClick: () => void;
  icon: React.ReactNode; label: string;
}> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={[
      'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
      active
        ? 'bg-sage-500/20 text-sage-400 border border-sage-500/40 shadow-glow-sage'
        : 'text-charcoal-500 hover:text-charcoal-300',
    ].join(' ')}
  >
    {icon}
    {label}
  </button>
);

const IconButton: React.FC<{ onClick: () => void; label: string; children: React.ReactNode }> = ({
  onClick, label, children,
}) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
  >
    {children}
  </button>
);

export default Header;


================================================================
FILE: ./components/layout/PageWrapper.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Header } from './Header';
import { BottomNav, NavTab } from './BottomNav';
import { SideMenu } from './SideMenu';
import { BottomSheet } from '@/components/shared/BottomSheet';
import {
  MessageCircle, HelpCircle, Mail, Ticket,
  Headphones,
} from 'lucide-react';

interface PageWrapperProps {
  children: React.ReactNode;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  badges?: Partial<Record<NavTab, number>>;
  unreadNotifications?: number;
  onNotificationsOpen?: () => void;
  onScanOpen?: () => void;
  user?: { name: string; id: string; kycLevel?: number };
}

export const PageWrapper: React.FC<PageWrapperProps> = ({
  children,
  activeTab,
  onTabChange,
  badges,
  unreadNotifications = 0,
  onNotificationsOpen,
  onScanOpen,
  user,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [headerTab, setHeaderTab] = useState<'exchange' | 'wallet'>('exchange');

  const handleNavigate = (id: string) => {
    if (id === 'logout') {
      // Handled by parent
      console.log('logout');
      return;
    }
    // Map side-menu items to nav tabs or custom routes
    const tabMap: Record<string, NavTab> = {
      wallet: 'wallet',
      markets: 'markets',
      discover: 'discover',
    };
    if (tabMap[id]) onTabChange(tabMap[id]);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)' }}>
      {/* Header */}
      <Header
        onMenuOpen={() => setMenuOpen(true)}
        onSupportOpen={() => setSupportOpen(true)}
        onScanOpen={() => onScanOpen?.()}
        onNotificationsOpen={() => onNotificationsOpen?.()}
        unreadCount={unreadNotifications}
        activeTab={headerTab}
        onTabChange={setHeaderTab}
      />

      {/* Side Menu */}
      <SideMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        user={user}
      />

      {/* Support bottom sheet */}
      <BottomSheet
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        title="Help & Support"
      >
        <div className="space-y-1 pb-2">
          {[
            { icon: <MessageCircle className="w-5 h-5 text-azure-400" />, label: 'Live Chat', sub: 'Available 24/7', color: 'hover:bg-azure-500/10' },
            { icon: <HelpCircle className="w-5 h-5 text-sage-400" />,    label: 'FAQ',       sub: 'Browse common questions', color: 'hover:bg-sage-500/10' },
            { icon: <Ticket className="w-5 h-5 text-violet-400" />,      label: 'Submit Ticket', sub: 'We reply within 24h', color: 'hover:bg-violet-500/10' },
            { icon: <Mail className="w-5 h-5 text-amber-400" />,         label: 'Email Us',  sub: 'support@rwatrading.com', color: 'hover:bg-amber-500/10' },
          ].map(item => (
            <button
              key={item.label}
              className={`flex items-center gap-4 w-full px-4 py-4 rounded-2xl transition-all duration-200 active:scale-[0.98] ${item.color}`}
            >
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

      {/* Page content */}
      <main
        className="relative"
        style={{
          paddingTop: '64px',
          paddingBottom: 'calc(80px + env(safe-area-inset-bottom))',
        }}
      >
        {children}
      </main>

      {/* Bottom Nav */}
      <BottomNav active={activeTab} onChange={onTabChange} badges={badges} />
    </div>
  );
};

export default PageWrapper;


================================================================
FILE: ./components/layout/SideMenu.tsx
================================================================

'use client';
import React from 'react';
import {
  X, User, FileText, Shield, CheckCircle,
  Users, HelpCircle, Settings, Info, LogOut,
  ChevronRight,
} from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface MenuItemDef {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  badgeVariant?: 'success' | 'warning' | 'danger' | 'info' | 'sage';
  destructive?: boolean;
}

const menuItems: MenuItemDef[] = [
  { id: 'orders',       label: 'Orders',       icon: <FileText className="w-5 h-5" /> },
  { id: 'security',     label: 'Security',      icon: <Shield className="w-5 h-5" /> },
  { id: 'verification', label: 'Verification',  icon: <CheckCircle className="w-5 h-5" />, badge: 'KYC', badgeVariant: 'warning' },
  { id: 'referrals',    label: 'Referrals',     icon: <Users className="w-5 h-5" />, badge: 3, badgeVariant: 'sage' },
  { id: 'help',         label: 'Help & Support', icon: <HelpCircle className="w-5 h-5" /> },
  { id: 'settings',     label: 'Settings',      icon: <Settings className="w-5 h-5" /> },
  { id: 'about',        label: 'About',         icon: <Info className="w-5 h-5" /> },
];

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  user?: { name: string; id: string; avatar?: string; kycLevel?: number };
}

export const SideMenu: React.FC<SideMenuProps> = ({ open, onClose, onNavigate, user }) => {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-charcoal-900/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className="fixed top-0 left-0 bottom-0 z-50 w-72 flex flex-col animate-slide-up"
        style={{
          background: 'rgba(15, 29, 47, 0.98)',
          backdropFilter: 'blur(24px)',
          borderRight: '1px solid rgba(113, 156, 138, 0.15)',
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Close button */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="text-xs text-charcoal-500 font-medium tracking-widest uppercase">Menu</span>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile section */}
        <button
          onClick={() => { onNavigate('profile'); onClose(); }}
          className="flex items-center gap-3 mx-3 px-3 py-3.5 rounded-2xl hover:bg-midnight-800 transition-all duration-200 active:scale-[0.98] group"
        >
          {/* Avatar */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sage-600 to-midnight-700 flex items-center justify-center flex-shrink-0 ring-2 ring-sage-500/30">
            {user?.avatar
              ? <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="" />
              : <User className="w-5 h-5 text-sage-300" />
            }
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-charcoal-100 leading-tight">
              {user?.name || 'Guest User'}
            </p>
            <p className="text-xs text-charcoal-500 mt-0.5">
              {user?.id ? `ID: ${user.id}` : 'Connect wallet to continue'}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-charcoal-600 group-hover:text-charcoal-400 transition-colors" />
        </button>

        {/* Divider */}
        <div className="mx-5 my-2 border-t border-midnight-700/60" />

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {menuItems.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              onClick={() => { onNavigate(item.id); onClose(); }}
            />
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-5 my-2 border-t border-midnight-700/60" />

        {/* Logout */}
        <div className="px-3 pb-4">
          <button
            onClick={() => onNavigate('logout')}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200 active:scale-95"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>

        {/* Version */}
        <p className="text-center text-[10px] text-charcoal-700 pb-2">RWA Trading v1.0.0</p>
      </aside>
    </>
  );
};

const MenuItem: React.FC<{ item: MenuItemDef; onClick: () => void }> = ({ item, onClick }) => (
  <button
    onClick={onClick}
    className={[
      'flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all duration-200 active:scale-[0.98] group',
      item.destructive
        ? 'text-red-400 hover:bg-red-500/10'
        : 'text-charcoal-300 hover:text-charcoal-100 hover:bg-midnight-800',
    ].join(' ')}
  >
    <span className={item.destructive ? 'text-red-400' : 'text-charcoal-500 group-hover:text-charcoal-300 transition-colors'}>
      {item.icon}
    </span>
    <span className="flex-1 text-sm font-medium text-left">{item.label}</span>
    {item.badge !== undefined && (
      <Badge variant={item.badgeVariant || 'default'} size="sm">{item.badge}</Badge>
    )}
    <ChevronRight className="w-3.5 h-3.5 text-charcoal-700 group-hover:text-charcoal-500 transition-colors flex-shrink-0" />
  </button>
);

export default SideMenu;


================================================================
FILE: ./components/markets/AssetCard.tsx
================================================================

'use client';
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Asset } from '@/components/home/AssetListItem';

const fmtPrice = (n: number) => {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  if (n >= 1) return `$${n.toFixed(2)}`;
  return `$${n.toFixed(4)}`;
};

interface AssetCardProps {
  asset: Asset;
  onPress: (asset: Asset) => void;
}

export const AssetCard: React.FC<AssetCardProps> = ({ asset, onPress }) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      onClick={() => onPress(asset)}
      className="p-4 rounded-2xl border border-midnight-700 bg-midnight-800/60 hover:border-sage-500/30 hover:bg-midnight-800 active:scale-[0.97] transition-all duration-200 cursor-pointer"
      style={{ backdropFilter: 'blur(8px)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white"
          style={{ background: asset.iconBg }}
        >
          {asset.iconText}
        </div>
        <span className={[
          'flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-lg',
          isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400',
        ].join(' ')}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
        </span>
      </div>

      {/* Symbol */}
      <p className="text-sm font-bold text-charcoal-100">{asset.symbol}</p>
      <p className="text-xs text-charcoal-600 truncate mb-3">{asset.name}</p>

      {/* Price + sparkline placeholder */}
      <div className="flex items-end justify-between">
        <p className="text-base font-semibold font-mono text-charcoal-100">{fmtPrice(asset.price)}</p>
        {/* Mini sparkline bars */}
        <div className="flex items-end gap-0.5 h-6">
          {Array.from({ length: 8 }).map((_, i) => {
            const h = 20 + Math.random() * 80;
            return (
              <div
                key={i}
                className={`w-1 rounded-sm transition-all ${isPositive ? 'bg-emerald-500/60' : 'bg-red-500/60'}`}
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AssetCard;


================================================================
FILE: ./components/markets/AssetDetailPage.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { ArrowLeft, Star, Share2, Bell } from 'lucide-react';
import { PriceChart } from './PriceChart';
import { AssetStats } from './AssetStats';
import { AssetInfo } from './AssetInfo';
import { AssetNews } from './AssetNews';
import { Button } from '@/components/shared/Button';
import { Badge } from '@/components/shared/Badge';
import type { Asset } from '@/components/home/AssetListItem';

type DetailTab = 'chart' | 'info' | 'stats' | 'news';

const tabs: { id: DetailTab; label: string }[] = [
  { id: 'chart', label: 'Chart' },
  { id: 'info',  label: 'Info' },
  { id: 'stats', label: 'Stats' },
  { id: 'news',  label: 'News' },
];

interface AssetDetailPageProps {
  asset: Asset;
  onBack: () => void;
  onBuy: (asset: Asset) => void;
  onSell: (asset: Asset) => void;
  onSetAlert: (asset: Asset) => void;
}

export const AssetDetailPage: React.FC<AssetDetailPageProps> = ({
  asset, onBack, onBuy, onSell, onSetAlert,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('chart');
  const [favorited, setFavorited] = useState(asset.isFavorite ?? false);
  const isPositive = asset.change24h >= 0;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-xl bg-midnight-800 border border-midnight-700 text-charcoal-400 hover:text-charcoal-100 transition-all active:scale-95">
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 flex-1">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: asset.iconBg }}>
            {asset.iconText}
          </div>
          <div>
            <h1 className="text-base font-bold text-charcoal-50 leading-tight">{asset.symbol}</h1>
            <p className="text-xs text-charcoal-600">{asset.name}</p>
          </div>
          <Badge variant={isPositive ? 'success' : 'danger'} size="sm" className="ml-1">
            {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
          </Badge>
        </div>

        <div className="flex items-center gap-1">
          <button onClick={() => setFavorited(f => !f)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-midnight-800 border border-midnight-700 text-charcoal-400 hover:text-charcoal-100 transition-all active:scale-95">
            <Star className={`w-4 h-4 ${favorited ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-midnight-800 border border-midnight-700 text-charcoal-400 hover:text-charcoal-100 transition-all active:scale-95">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex items-center gap-1 px-4 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={[
              'flex-1 py-2 rounded-xl text-xs font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
                : 'text-charcoal-600 hover:text-charcoal-400',
            ].join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto pb-32 space-y-4">
        {activeTab === 'chart' && (
          <PriceChart symbol={asset.symbol} currentPrice={asset.price} change24h={asset.change24h} />
        )}
        {activeTab === 'info' && (
          <AssetInfo
            description={`${asset.name} is a tokenized real-world asset that gives holders fractional ownership and yield exposure. Built on blockchain rails for 24/7 liquidity and transparent settlement.`}
            assetType={asset.category ?? 'RWA'}
            contractAddress="0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984"
            website="https://rwatrading.com"
            whitepaper="https://rwatrading.com/whitepaper"
            tags={['ERC-20', 'Yield-Bearing']}
          />
        )}
        {activeTab === 'stats' && (
          <AssetStats
            high24h={asset.price * 1.04}
            low24h={asset.price * 0.96}
            volume24h={asset.price * 128400}
            marketCap={asset.price * 4200000}
            circulatingSupply="4.2M"
            totalSupply="10M"
            allTimeHigh={asset.price * 1.68}
            allTimeLow={asset.price * 0.23}
          />
        )}
        {activeTab === 'news' && <AssetNews symbol={asset.symbol} />}
      </div>

      {/* Fixed bottom actions */}
      <div
        className="fixed bottom-0 left-0 right-0 px-4 pb-6 pt-3 border-t border-midnight-700/60"
        style={{
          background: 'rgba(15,29,47,0.97)',
          backdropFilter: 'blur(20px)',
          paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
        }}
      >
        {/* Set alert */}
        <button
          onClick={() => onSetAlert(asset)}
          className="flex items-center justify-center gap-1.5 w-full mb-2 text-xs text-charcoal-500 hover:text-charcoal-300 transition-colors"
        >
          <Bell className="w-3.5 h-3.5" /> Set price alert
        </button>

        {/* Buy / Sell */}
        <div className="flex gap-3">
          <Button variant="danger" fullWidth size="lg" onClick={() => onSell(asset)}>
            Sell {asset.symbol}
          </Button>
          <Button
            fullWidth size="lg"
            className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow-emerald"
            onClick={() => onBuy(asset)}
          >
            Buy {asset.symbol}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssetDetailPage;


================================================================
FILE: ./components/markets/AssetInfo.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Copy, ExternalLink, Check } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface AssetInfoProps {
  description: string;
  assetType: string;
  contractAddress?: string;
  website?: string;
  whitepaper?: string;
  tags?: string[];
}

export const AssetInfo: React.FC<AssetInfoProps> = ({
  description, assetType, contractAddress, website, whitepaper, tags = [],
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const copyAddress = () => {
    if (!contractAddress) return;
    navigator.clipboard.writeText(contractAddress).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncate = (s: string) => `${s.slice(0, 8)}…${s.slice(-6)}`;

  return (
    <div className="px-4 space-y-4">
      {/* Asset type badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant="sage">{assetType}</Badge>
        {tags.map(tag => <Badge key={tag} variant="default">{tag}</Badge>)}
      </div>

      {/* Description */}
      <div>
        <p className={`text-sm text-charcoal-400 leading-relaxed ${!expanded ? 'line-clamp-3' : ''}`}>
          {description}
        </p>
        {description.length > 140 && (
          <button onClick={() => setExpanded(e => !e)} className="text-xs text-azure-400 mt-1 hover:text-azure-300 transition-colors">
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Contract address */}
      {contractAddress && (
        <div className="flex items-center justify-between bg-midnight-800/60 rounded-xl px-4 py-3 border border-midnight-700">
          <div>
            <p className="text-xs text-charcoal-500 mb-0.5 uppercase tracking-wider">Contract</p>
            <p className="text-sm font-mono text-charcoal-300">{truncate(contractAddress)}</p>
          </div>
          <button onClick={copyAddress} className="w-8 h-8 flex items-center justify-center rounded-lg bg-midnight-700 text-charcoal-400 hover:text-charcoal-100 transition-all active:scale-95">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Links */}
      <div className="flex gap-2">
        {website && (
          <a href={website} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-midnight-800 border border-midnight-700 text-xs text-azure-400 hover:text-azure-300 transition-colors">
            <ExternalLink className="w-3 h-3" /> Website
          </a>
        )}
        {whitepaper && (
          <a href={whitepaper} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-midnight-800 border border-midnight-700 text-xs text-azure-400 hover:text-azure-300 transition-colors">
            <ExternalLink className="w-3 h-3" /> Whitepaper
          </a>
        )}
      </div>
    </div>
  );
};

export default AssetInfo;


================================================================
FILE: ./components/markets/AssetNews.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Bookmark, Clock } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface NewsArticle {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  category: string;
  bookmarked?: boolean;
}

const MOCK_NEWS: NewsArticle[] = [
  { id: '1', title: 'Real estate tokenization market reaches $5B milestone', source: 'CoinDesk', timeAgo: '2h ago', category: 'RWA', bookmarked: false },
  { id: '2', title: 'Gold-backed tokens see record trading volume amid inflation concerns', source: 'Bloomberg', timeAgo: '4h ago', category: 'Commodities', bookmarked: true },
  { id: '3', title: 'Treasury bond tokens offer institutions new yield opportunities', source: 'Reuters', timeAgo: '6h ago', category: 'Bonds', bookmarked: false },
  { id: '4', title: 'DeFi staking yields outperform traditional finance for Q3', source: 'The Block', timeAgo: '1d ago', category: 'DeFi', bookmarked: false },
];

interface AssetNewsProps {
  symbol?: string;
}

export const AssetNews: React.FC<AssetNewsProps> = ({ symbol }) => {
  const [articles, setArticles] = useState(MOCK_NEWS);

  const toggleBookmark = (id: string) =>
    setArticles(a => a.map(article => article.id === id ? { ...article, bookmarked: !article.bookmarked } : article));

  return (
    <div className="px-4 space-y-3">
      {articles.map((article, i) => (
        <div key={article.id} className={`${i === 0 ? 'p-4' : 'py-3'} rounded-2xl ${i === 0 ? 'bg-midnight-800/80 border border-midnight-700' : 'border-b border-midnight-800'}`}>
          {/* Category + time */}
          <div className="flex items-center justify-between mb-2">
            <Badge variant={i === 0 ? 'sage' : 'default'} size="sm">{article.category}</Badge>
            <div className="flex items-center gap-1 text-xs text-charcoal-600">
              <Clock className="w-3 h-3" />
              {article.timeAgo}
            </div>
          </div>

          {/* Title */}
          <p className={`text-charcoal-200 leading-snug ${i === 0 ? 'text-sm font-semibold' : 'text-xs font-medium'}`}>
            {article.title}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-charcoal-600">{article.source}</span>
            <button
              onClick={() => toggleBookmark(article.id)}
              className="text-charcoal-600 hover:text-charcoal-300 transition-colors"
            >
              <Bookmark className={`w-3.5 h-3.5 ${article.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AssetNews;


================================================================
FILE: ./components/markets/AssetRow.tsx
================================================================

'use client';
import React from 'react';
import { Star } from 'lucide-react';
import type { Asset } from '@/components/home/AssetListItem';

const fmt = (n: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
const fmtPrice = (n: number) => n >= 1000 ? fmt(n) : n >= 1 ? n.toFixed(4) : n.toFixed(6);
const fmtVol = (n: number) => {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(1)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(0)}M`;
  return `$${(n / 1e3).toFixed(0)}K`;
};

interface AssetRowProps {
  asset: Asset & { volume24h?: number };
  onPress: (asset: Asset) => void;
  onFavoriteToggle?: (id: string) => void;
  showVolume?: boolean;
  rank?: number;
}

export const AssetRow: React.FC<AssetRowProps> = ({
  asset, onPress, onFavoriteToggle, showVolume = false, rank,
}) => {
  const isPositive = asset.change24h >= 0;

  return (
    <div
      onClick={() => onPress(asset)}
      className="flex items-center gap-3 px-4 py-3.5 hover:bg-midnight-800/50 active:bg-midnight-800 transition-colors duration-150 cursor-pointer"
    >
      {/* Rank */}
      {rank !== undefined && (
        <span className="w-5 text-center text-xs text-charcoal-700 font-mono flex-shrink-0">{rank}</span>
      )}

      {/* Favorite */}
      {onFavoriteToggle && (
        <button
          className="flex-shrink-0"
          onClick={e => { e.stopPropagation(); onFavoriteToggle(asset.id); }}
        >
          <Star className={`w-4 h-4 transition-colors ${asset.isFavorite ? 'fill-amber-400 text-amber-400' : 'text-charcoal-700 hover:text-charcoal-500'}`} />
        </button>
      )}

      {/* Icon */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
        style={{ background: asset.iconBg }}
      >
        {asset.iconText}
      </div>

      {/* Name + volume */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100">{asset.symbol}</p>
        <p className="text-xs text-charcoal-600 truncate">
          {showVolume && asset.volume24h ? fmtVol(asset.volume24h) : asset.name}
        </p>
      </div>

      {/* Price */}
      <div className="text-center hidden sm:block">
        <p className="text-sm font-mono text-charcoal-300">${fmtPrice(asset.price)}</p>
      </div>

      {/* Change badge */}
      <div className="flex-shrink-0 min-w-[60px] text-right">
        <span className={[
          'inline-block px-2 py-1 rounded-lg text-xs font-semibold',
          isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400',
        ].join(' ')}>
          {isPositive ? '+' : ''}{fmt(asset.change24h)}%
        </span>
      </div>
    </div>
  );
};

export default AssetRow;


================================================================
FILE: ./components/markets/AssetStats.tsx
================================================================

import React from 'react';

interface StatItem { label: string; value: string; sub?: string; highlight?: boolean; }

interface AssetStatsProps {
  high24h: number;
  low24h: number;
  volume24h: number;
  marketCap?: number;
  circulatingSupply?: string;
  totalSupply?: string;
  allTimeHigh?: number;
  allTimeLow?: number;
}

const fmt = (n: number) => new Intl.NumberFormat('en-US').format(n);
const fmtCurrency = (n: number) => {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(2)}K`;
  return `$${n.toFixed(2)}`;
};

export const AssetStats: React.FC<AssetStatsProps> = ({
  high24h, low24h, volume24h, marketCap,
  circulatingSupply, totalSupply, allTimeHigh, allTimeLow,
}) => {
  const stats: StatItem[] = [
    { label: '24h High', value: `$${high24h.toFixed(2)}`, highlight: true },
    { label: '24h Low',  value: `$${low24h.toFixed(2)}` },
    { label: '24h Volume', value: fmtCurrency(volume24h) },
    ...(marketCap      ? [{ label: 'Market Cap',   value: fmtCurrency(marketCap) }] : []),
    ...(circulatingSupply ? [{ label: 'Circulating', value: circulatingSupply }] : []),
    ...(totalSupply    ? [{ label: 'Total Supply', value: totalSupply }] : []),
    ...(allTimeHigh    ? [{ label: 'All-Time High', value: `$${allTimeHigh.toFixed(2)}`, highlight: true }] : []),
    ...(allTimeLow     ? [{ label: 'All-Time Low',  value: `$${allTimeLow.toFixed(2)}` }] : []),
  ];

  return (
    <div className="px-4">
      <div className="grid grid-cols-2 gap-3">
        {stats.map(stat => (
          <div key={stat.label} className="bg-midnight-800/60 rounded-2xl px-4 py-3 border border-midnight-700/60">
            <p className="text-xs text-charcoal-500 mb-1 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-sm font-semibold font-mono ${stat.highlight ? 'text-charcoal-100' : 'text-charcoal-300'}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetStats;


================================================================
FILE: ./components/markets/MarketFilters.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { BottomSheet } from '@/components/shared/BottomSheet';
import { Button } from '@/components/shared/Button';
import { Toggle } from '@/components/shared/Toggle';

export interface FilterState {
  sort: 'price' | 'change' | 'volume' | 'name';
  order: 'asc' | 'desc';
  category: string[];
  onlyGainers: boolean;
}

const defaultFilters: FilterState = {
  sort: 'volume', order: 'desc', category: [], onlyGainers: false,
};

const sortOptions = [
  { id: 'volume', label: 'Volume' },
  { id: 'change', label: '24h Change' },
  { id: 'price',  label: 'Price' },
  { id: 'name',   label: 'Name' },
] as const;

const categories = [
  { id: 'crypto',    label: 'Crypto',      color: 'text-azure-400 border-azure-500/40 bg-azure-500/10' },
  { id: 'estate',    label: 'Real Estate', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10' },
  { id: 'commodity', label: 'Commodities', color: 'text-amber-400 border-amber-500/40 bg-amber-500/10' },
  { id: 'bond',      label: 'Bonds',       color: 'text-azure-400 border-azure-500/40 bg-azure-500/10' },
  { id: 'equity',    label: 'Equities',    color: 'text-violet-400 border-violet-500/40 bg-violet-500/10' },
];

interface MarketFiltersProps {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (f: FilterState) => void;
}

export const MarketFilters: React.FC<MarketFiltersProps> = ({ open, onClose, filters, onApply }) => {
  const [local, setLocal] = useState<FilterState>(filters);

  const toggleCategory = (id: string) =>
    setLocal(f => ({
      ...f,
      category: f.category.includes(id) ? f.category.filter(c => c !== id) : [...f.category, id],
    }));

  const reset = () => setLocal(defaultFilters);

  const apply = () => { onApply(local); onClose(); };

  return (
    <BottomSheet open={open} onClose={onClose} title="Filter & Sort">
      <div className="space-y-5 pb-2">

        {/* Sort by */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Sort By</p>
          <div className="grid grid-cols-2 gap-2">
            {sortOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setLocal(f => ({ ...f, sort: opt.id as FilterState['sort'] }))}
                className={[
                  'py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                  local.sort === opt.id
                    ? 'bg-sage-500/20 text-sage-300 border-sage-500/40'
                    : 'bg-midnight-800 text-charcoal-400 border-midnight-600 hover:border-midnight-500',
                ].join(' ')}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Order */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Order</p>
          <div className="flex gap-2">
            {(['desc', 'asc'] as const).map(o => (
              <button
                key={o}
                onClick={() => setLocal(f => ({ ...f, order: o }))}
                className={[
                  'flex-1 py-2.5 rounded-xl text-sm font-medium border transition-all duration-200',
                  local.order === o
                    ? 'bg-sage-500/20 text-sage-300 border-sage-500/40'
                    : 'bg-midnight-800 text-charcoal-400 border-midnight-600',
                ].join(' ')}
              >
                {o === 'desc' ? '↓ Descending' : '↑ Ascending'}
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <p className="text-xs text-charcoal-500 uppercase tracking-wider mb-2 font-medium">Asset Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const active = local.category.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200',
                    active ? cat.color : 'bg-midnight-800 text-charcoal-500 border-midnight-600',
                  ].join(' ')}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Only gainers */}
        <Toggle
          checked={local.onlyGainers}
          onChange={v => setLocal(f => ({ ...f, onlyGainers: v }))}
          label="Show Gainers Only"
          description="Hide assets with negative 24h change"
        />

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" fullWidth onClick={reset}>Reset</Button>
          <Button variant="primary" fullWidth onClick={apply}>Apply Filters</Button>
        </div>
      </div>
    </BottomSheet>
  );
};

export { defaultFilters };
export default MarketFilters;


================================================================
FILE: ./components/markets/MarketHeader.tsx
================================================================

'use client';
import React, { useState } from 'react';

type MarketTab = 'spot' | 'futures' | 'rwa';

interface MarketHeaderProps {
  onTabChange?: (tab: MarketTab) => void;
}

const tabs: { id: MarketTab; label: string }[] = [
  { id: 'spot',    label: 'Spot' },
  { id: 'futures', label: 'Futures' },
  { id: 'rwa',     label: 'RWA' },
];

export const MarketHeader: React.FC<MarketHeaderProps> = ({ onTabChange }) => {
  const [active, setActive] = useState<MarketTab>('spot');

  const handle = (tab: MarketTab) => { setActive(tab); onTabChange?.(tab); };

  return (
    <div className="px-4 pt-4 pb-2">
      <h1 className="text-xl font-bold text-charcoal-50 mb-3">Markets</h1>
      <div className="flex items-center gap-1 bg-midnight-800/80 rounded-2xl p-1 border border-midnight-700">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handle(tab.id)}
            className={[
              'flex-1 py-2 rounded-xl text-sm font-medium transition-all duration-200',
              active === tab.id
                ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
                : 'text-charcoal-500 hover:text-charcoal-300',
            ].join(' ')}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MarketHeader;


================================================================
FILE: ./components/markets/PriceChart.tsx
================================================================

'use client';
import React, { useState, useMemo } from 'react';
import { Maximize2 } from 'lucide-react';

type Timeframe = '1D' | '1W' | '1M' | '3M' | '1Y' | 'All';

interface PriceChartProps {
  symbol: string;
  currentPrice: number;
  change24h: number;
  onFullscreen?: () => void;
}

const timeframes: Timeframe[] = ['1D', '1W', '1M', '3M', '1Y', 'All'];

// Generates a smooth mock price path using seeded randomness
function generatePath(points: number, up: boolean): number[] {
  const arr: number[] = [50];
  for (let i = 1; i < points; i++) {
    const delta = (Math.random() - (up ? 0.42 : 0.58)) * 8;
    arr.push(Math.min(95, Math.max(5, arr[i - 1] + delta)));
  }
  return arr;
}

function pathToSVG(pts: number[], w: number, h: number): string {
  if (pts.length < 2) return '';
  const step = w / (pts.length - 1);
  return pts.map((y, i) => `${i === 0 ? 'M' : 'L'} ${i * step} ${h - (y / 100) * h}`).join(' ');
}

export const PriceChart: React.FC<PriceChartProps> = ({ symbol, currentPrice, change24h, onFullscreen }) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('1D');
  const isPositive = change24h >= 0;

  const pts = useMemo(() => generatePath(60, isPositive), [timeframe, isPositive]);
  const W = 340; const H = 120;
  const linePath = pathToSVG(pts, W, H);
  const areaPath = `${linePath} L ${W} ${H} L 0 ${H} Z`;

  const color = isPositive ? '#10b981' : '#ef4444';
  const colorFaint = isPositive ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)';

  return (
    <div className="px-4">
      {/* Price header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-2xl font-bold font-mono text-charcoal-50">
            ${new Intl.NumberFormat('en-US', { minimumFractionDigits: 2 }).format(currentPrice)}
          </p>
          <p className={`text-sm font-medium mt-0.5 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{change24h.toFixed(2)}% (24h)
          </p>
        </div>
        {onFullscreen && (
          <button
            onClick={onFullscreen}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-midnight-800 border border-midnight-700 text-charcoal-500 hover:text-charcoal-300 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* SVG Chart */}
      <div className="relative w-full rounded-xl overflow-hidden" style={{ height: `${H}px` }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Area fill */}
          <path d={areaPath} fill="url(#chartGrad)" />
          {/* Line */}
          <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* End dot */}
          {pts.length > 0 && (
            <circle
              cx={W}
              cy={H - (pts[pts.length - 1] / 100) * H}
              r="4"
              fill={color}
              stroke="white"
              strokeWidth="1.5"
            />
          )}
        </svg>
      </div>

      {/* Timeframe selector */}
      <div className="flex items-center gap-1 mt-3">
        {timeframes.map(tf => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            className={[
              'flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
              timeframe === tf
                ? 'bg-sage-500/20 text-sage-300'
                : 'text-charcoal-600 hover:text-charcoal-400',
            ].join(' ')}
          >
            {tf}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PriceChart;


================================================================
FILE: ./components/markets/SearchBar.tsx
================================================================

'use client';
import React, { useRef, useState } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  onFilterOpen?: () => void;
  placeholder?: string;
  activeFilterCount?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value, onChange, onFilterOpen,
  placeholder = 'Search assets, pairs…',
  activeFilterCount = 0,
}) => {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-2 px-4 py-3">
      {/* Input */}
      <div className={[
        'flex-1 flex items-center gap-2 px-3 rounded-2xl border transition-all duration-200',
        focused
          ? 'border-azure-500/60 bg-midnight-800 ring-2 ring-azure-500/20'
          : 'border-midnight-600 bg-midnight-800/60 hover:border-midnight-500',
      ].join(' ')} style={{ height: '48px' }}>
        <Search className={`w-4 h-4 flex-shrink-0 transition-colors ${focused ? 'text-azure-400' : 'text-charcoal-600'}`} />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none"
        />
        {value && (
          <button onClick={() => { onChange(''); inputRef.current?.focus(); }}
            className="text-charcoal-500 hover:text-charcoal-300 transition-colors">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Filter button */}
      {onFilterOpen && (
        <button
          onClick={onFilterOpen}
          className={[
            'relative w-12 h-12 flex items-center justify-center rounded-2xl border transition-all duration-200 flex-shrink-0 active:scale-95',
            activeFilterCount > 0
              ? 'bg-sage-500/20 border-sage-500/40 text-sage-400'
              : 'bg-midnight-800/60 border-midnight-600 text-charcoal-500 hover:text-charcoal-300 hover:border-midnight-500',
          ].join(' ')}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-sage-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};

export default SearchBar;


================================================================
FILE: ./components/positions/ClosePositionModal.tsx
================================================================



================================================================
FILE: ./components/positions/PositionCard.tsx
================================================================



================================================================
FILE: ./components/positions/PositionsManager.tsx
================================================================



================================================================
FILE: ./components/positions/StopLossModal.tsx
================================================================



================================================================
FILE: ./components/positions/TakeProfitModal.tsx
================================================================



================================================================
FILE: ./components/rewards/DailyCheckIn.tsx
================================================================



================================================================
FILE: ./components/rewards/ReferralPanel.tsx
================================================================



================================================================
FILE: ./components/rewards/RewardsHub.tsx
================================================================



================================================================
FILE: ./components/rewards/StakingRewards.tsx
================================================================



================================================================
FILE: ./components/rewards/TasksList.tsx
================================================================



================================================================
FILE: ./components/settings/AppearanceSettings.tsx
================================================================



================================================================
FILE: ./components/settings/NotificationSettings.tsx
================================================================



================================================================
FILE: ./components/settings/SecuritySettings.tsx
================================================================



================================================================
FILE: ./components/settings/SettingsPanel.tsx
================================================================



================================================================
FILE: ./components/shared/Badge.tsx
================================================================

import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'sage' | 'violet' | 'amber';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-charcoal-700 text-charcoal-300',
  success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
  warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
  danger:  'bg-red-500/20 text-red-400 border border-red-500/30',
  info:    'bg-azure-500/20 text-azure-400 border border-azure-500/30',
  sage:    'bg-sage-500/20 text-sage-400 border border-sage-500/30',
  violet:  'bg-violet-500/20 text-violet-400 border border-violet-500/30',
  amber:   'bg-amber-500/20 text-amber-400 border border-amber-500/30',
};

const dotColors: Record<BadgeVariant, string> = {
  default: 'bg-charcoal-400', success: 'bg-emerald-400', warning: 'bg-amber-400',
  danger: 'bg-red-400', info: 'bg-azure-400', sage: 'bg-sage-400', violet: 'bg-violet-400', amber: 'bg-amber-400',
};

export const Badge: React.FC<BadgeProps> = ({ variant = 'default', size = 'sm', dot, children, className = '' }) => (
  <span className={[
    'inline-flex items-center gap-1 font-medium rounded-full',
    size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
    variantClasses[variant], className,
  ].join(' ')}>
    {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
    {children}
  </span>
);
export default Badge;


================================================================
FILE: ./components/shared/BottomSheet.tsx
================================================================

'use client';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showHandle?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({ open, onClose, title, children, showHandle = true }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative w-full max-h-[90vh] animate-slide-up"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="glass-card rounded-t-3xl border border-sage-500/20 border-b-0 flex flex-col max-h-[90vh]">
          {/* Handle */}
          {showHandle && (
            <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
              <div className="w-10 h-1 bg-charcoal-600 rounded-full" />
            </div>
          )}
          {/* Header */}
          {title && (
            <div className="flex items-center justify-between px-5 py-3 border-b border-midnight-700 flex-shrink-0">
              <h2 className="text-base font-semibold text-charcoal-100">{title}</h2>
              <button onClick={onClose} className="p-1.5 rounded-lg text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {/* Content */}
          <div className="overflow-y-auto px-5 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
};
export default BottomSheet;


================================================================
FILE: ./components/shared/Button.tsx
================================================================

import React from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'amber' | 'violet';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:   'bg-sage-500 hover:bg-sage-400 text-white shadow-glow-sage',
  secondary: 'bg-midnight-700 hover:bg-midnight-600 text-charcoal-100 border border-sage-500/30',
  ghost:     'bg-transparent hover:bg-midnight-800 text-charcoal-300 border border-charcoal-700',
  danger:    'bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30',
  amber:     'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-charcoal-900 font-semibold shadow-glow-amber',
  violet:    'bg-violet-600/20 hover:bg-violet-600/30 text-violet-400 border border-violet-500/30',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-11 px-4 text-sm rounded-xl gap-2',
  lg: 'h-14 px-6 text-base rounded-xl gap-2',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, fullWidth, leftIcon, rightIcon, children, disabled, className = '', ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center font-medium',
          'transition-all duration-200 active:scale-95',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-500 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900',
          'disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth ? 'w-full' : '',
          className,
        ].join(' ')}
        {...props}
      >
        {loading ? (
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
        ) : leftIcon}
        {children && <span>{children}</span>}
        {!loading && rightIcon}
      </button>
    );
  }
);
Button.displayName = 'Button';
export default Button;


================================================================
FILE: ./components/shared/Card.tsx
================================================================

import React from 'react';

type CardVariant = 'glass' | 'solid' | 'accent' | 'success' | 'warning' | 'danger';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  glass:   'bg-gradient-to-br from-sage-900/30 to-midnight-900/30 backdrop-blur-xl border border-sage-500/20',
  solid:   'bg-midnight-800 border border-midnight-700',
  accent:  'bg-gradient-to-br from-azure-900/40 to-midnight-900/40 backdrop-blur-xl border border-azure-500/30',
  success: 'bg-emerald-900/20 border border-emerald-500/30',
  warning: 'bg-amber-900/20 border border-amber-500/30',
  danger:  'bg-red-900/20 border border-red-500/30',
};

const paddingClasses = { none: '', sm: 'p-3', md: 'p-4', lg: 'p-6' };

export const Card: React.FC<CardProps> = ({
  variant = 'glass', padding = 'md', hoverable = false, children, className = '', ...props
}) => (
  <div
    className={[
      'rounded-2xl',
      variantClasses[variant],
      paddingClasses[padding],
      hoverable ? 'cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-sage active:scale-[0.99]' : '',
      className,
    ].join(' ')}
    {...props}
  >
    {children}
  </div>
);
export default Card;


================================================================
FILE: ./components/shared/EmptyState.tsx
================================================================

import React from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  secondaryAction?: { label: string; onClick: () => void };
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon, title, description, action, secondaryAction, className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
    {icon && (
      <div className="w-16 h-16 rounded-2xl bg-midnight-800 border border-midnight-700 flex items-center justify-center mb-4 text-charcoal-500">
        {icon}
      </div>
    )}
    <h3 className="text-base font-semibold text-charcoal-200 mb-1">{title}</h3>
    {description && <p className="text-sm text-charcoal-500 max-w-xs mb-6">{description}</p>}
    {(action || secondaryAction) && (
      <div className="flex flex-col gap-2 w-full max-w-xs">
        {action && <Button variant="primary" fullWidth onClick={action.onClick}>{action.label}</Button>}
        {secondaryAction && <Button variant="ghost" fullWidth onClick={secondaryAction.onClick}>{secondaryAction.label}</Button>}
      </div>
    )}
  </div>
);
export default EmptyState;


================================================================
FILE: ./components/shared/ErrorState.tsx
================================================================

import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onContactSupport?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  onContactSupport,
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
    <div className="w-16 h-16 rounded-2xl bg-red-900/20 border border-red-500/30 flex items-center justify-center mb-4">
      <AlertCircle className="w-8 h-8 text-red-400" />
    </div>
    <h3 className="text-base font-semibold text-charcoal-100 mb-1">{title}</h3>
    <p className="text-sm text-charcoal-500 max-w-xs mb-6">{message}</p>
    <div className="flex flex-col gap-2 w-full max-w-xs">
      {onRetry && (
        <Button variant="primary" fullWidth leftIcon={<RefreshCw className="w-4 h-4" />} onClick={onRetry}>
          Try Again
        </Button>
      )}
      {onContactSupport && (
        <Button variant="ghost" fullWidth onClick={onContactSupport}>Contact Support</Button>
      )}
    </div>
  </div>
);
export default ErrorState;


================================================================
FILE: ./components/shared/Input.tsx
================================================================

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, rightElement, fullWidth = true, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={inputId} className="block text-xs font-medium text-charcoal-400 mb-1.5 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 text-charcoal-500 pointer-events-none">{leftIcon}</div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={[
              'w-full h-13 bg-midnight-800/80 border rounded-xl text-sm text-charcoal-100',
              'placeholder:text-charcoal-600 transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-azure-500/50 focus:border-azure-500',
              'disabled:opacity-40 disabled:cursor-not-allowed',
              error ? 'border-red-500/60 focus:ring-red-500/30' : 'border-midnight-600 hover:border-midnight-500',
              leftIcon ? 'pl-10' : 'pl-4',
              rightElement ? 'pr-24' : 'pr-4',
              className,
            ].join(' ')}
            style={{ height: '52px' }}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 flex items-center gap-1">{rightElement}</div>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        {hint && !error && <p className="mt-1 text-xs text-charcoal-500">{hint}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;


================================================================
FILE: ./components/shared/Modal.tsx
================================================================

'use client';
import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'full';
  showClose?: boolean;
}

const sizeClasses = {
  sm:   'max-w-sm',
  md:   'max-w-md',
  lg:   'max-w-lg',
  full: 'max-w-full mx-4',
};

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children, footer, size = 'md', showClose = true }) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-charcoal-900/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      {/* Content */}
      <div className={`relative w-full ${sizeClasses[size]} animate-slide-up`}>
        <div className="glass-card rounded-2xl overflow-hidden border border-sage-500/20">
          {/* Header */}
          {(title || showClose) && (
            <div className="flex items-center justify-between px-5 py-4 border-b border-midnight-700">
              {title && <h2 className="text-base font-semibold text-charcoal-100">{title}</h2>}
              {showClose && (
                <button
                  onClick={onClose}
                  className="ml-auto p-1.5 rounded-lg text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
          {/* Body */}
          <div className="px-5 py-4">{children}</div>
          {/* Footer */}
          {footer && <div className="px-5 py-4 border-t border-midnight-700 space-y-2">{footer}</div>}
        </div>
      </div>
    </div>
  );
};
export default Modal;


================================================================
FILE: ./components/shared/ProgressBar.tsx
================================================================

import React from 'react';

interface ProgressBarProps {
  value: number;           // 0-100
  max?: number;
  color?: 'sage' | 'azure' | 'emerald' | 'amber' | 'violet' | 'red';
  size?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const colorClasses = {
  sage:    'from-sage-600 to-sage-400',
  azure:   'from-azure-600 to-azure-400',
  emerald: 'from-emerald-600 to-emerald-400',
  amber:   'from-amber-600 to-amber-400',
  violet:  'from-violet-600 to-violet-400',
  red:     'from-red-600 to-red-400',
};

const sizeClasses = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5' };

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value, max = 100, color = 'sage', size = 'sm', showLabel, animated, className = '',
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-xs text-charcoal-400 mb-1">
          <span>{value}</span><span>{pct.toFixed(0)}%</span>
        </div>
      )}
      <div className={`w-full bg-midnight-700 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-500 ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
export default ProgressBar;


================================================================
FILE: ./components/shared/Select.tsx
================================================================

import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectOption { value: string; label: string; }

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  fullWidth?: boolean;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  label, options, value, onChange, placeholder = 'Select...', error, fullWidth = true, className = '',
}) => (
  <div className={fullWidth ? 'w-full' : ''}>
    {label && (
      <label className="block text-xs font-medium text-charcoal-400 mb-1.5 uppercase tracking-wider">{label}</label>
    )}
    <div className="relative">
      <select
        value={value || ''}
        onChange={e => onChange?.(e.target.value)}
        className={[
          'w-full appearance-none bg-midnight-800/80 border rounded-xl px-4 pr-10 text-sm text-charcoal-100',
          'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-azure-500/50 focus:border-azure-500',
          error ? 'border-red-500/60' : 'border-midnight-600 hover:border-midnight-500',
          className,
        ].join(' ')}
        style={{ height: '52px' }}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal-500 pointer-events-none" />
    </div>
    {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
  </div>
);
export default Select;


================================================================
FILE: ./components/shared/Skeleton.tsx
================================================================

import React from 'react';

interface SkeletonProps { className?: string; rounded?: string; }
interface SkeletonCardProps { rows?: number; hasAvatar?: boolean; }

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', rounded = 'rounded-lg' }) => (
  <div className={`${rounded} bg-midnight-700/60 animate-pulse ${className}`} />
);

export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ lines = 1, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'}`} />
    ))}
  </div>
);

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ rows = 3, hasAvatar = false }) => (
  <div className="glass-card rounded-2xl p-4 space-y-3">
    {hasAvatar && (
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
    )}
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} className={`h-4 ${i % 2 === 0 ? 'w-full' : 'w-5/6'}`} />
    ))}
  </div>
);

export default Skeleton;


================================================================
FILE: ./components/shared/Spinner.tsx
================================================================

import React from 'react';

interface SpinnerProps { size?: 'sm' | 'md' | 'lg'; color?: string; className?: string; }

const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', color = 'text-sage-500', className = '' }) => (
  <svg
    className={`animate-spin ${sizes[size]} ${color} ${className}`}
    fill="none" viewBox="0 0 24 24"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);
export default Spinner;


================================================================
FILE: ./components/shared/Toast.tsx
================================================================

import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastProps extends ToastItem {
  onDismiss: (id: string) => void;
}

const config: Record<ToastType, { icon: React.ReactNode; classes: string }> = {
  success: { icon: <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />, classes: 'border-emerald-500/30 bg-emerald-900/20' },
  error:   { icon: <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />,     classes: 'border-red-500/30 bg-red-900/20' },
  warning: { icon: <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />, classes: 'border-amber-500/30 bg-amber-900/20' },
  info:    { icon: <Info className="w-5 h-5 text-azure-400 flex-shrink-0" />,          classes: 'border-azure-500/30 bg-azure-900/20' },
};

export const Toast: React.FC<ToastProps> = ({ id, type, title, message, duration = 5000, onDismiss }) => {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, onDismiss]);

  const { icon, classes } = config[type];
  return (
    <div className={`flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-xl shadow-lg animate-slide-up ${classes}`}>
      {icon}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-charcoal-100">{title}</p>
        {message && <p className="text-xs text-charcoal-400 mt-0.5">{message}</p>}
      </div>
      <button onClick={() => onDismiss(id)} className="text-charcoal-500 hover:text-charcoal-300 flex-shrink-0 transition-colors">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
export default Toast;


================================================================
FILE: ./components/shared/ToastContainer.tsx
================================================================

'use client';
import React, { createContext, useCallback, useContext, useState } from 'react';
import { Toast, ToastItem, ToastType } from './Toast';

interface ToastContextValue {
  show: (type: ToastType, title: string, message?: string, duration?: number) => void;
  success: (title: string, message?: string) => void;
  error:   (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
  info:    (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts(t => t.filter(x => x.id !== id));
  }, []);

  const show = useCallback((type: ToastType, title: string, message?: string, duration?: number) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(t => [...t.slice(-4), { id, type, title, message, duration }]);
  }, []);

  const ctx: ToastContextValue = {
    show,
    success: (t, m) => show('success', t, m),
    error:   (t, m) => show('error', t, m),
    warning: (t, m) => show('warning', t, m),
    info:    (t, m) => show('info', t, m),
  };

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      <div className="fixed top-4 right-4 z-[100] w-80 space-y-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className="pointer-events-auto">
            <Toast {...toast} onDismiss={dismiss} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

export default ToastProvider;


================================================================
FILE: ./components/shared/Toggle.tsx
================================================================

import React from 'react';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: 'sm' | 'md';
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, label, description, disabled, size = 'md' }) => {
  const track = size === 'sm' ? 'w-8 h-4' : 'w-11 h-6';
  const thumb = size === 'sm' ? 'w-3 h-3 top-0.5' : 'w-5 h-5 top-0.5';
  const translate = size === 'sm' ? 'translate-x-4' : 'translate-x-5';

  return (
    <label className={`flex items-start gap-3 ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}>
      <div className="relative flex-shrink-0 mt-0.5">
        <input type="checkbox" className="sr-only" checked={checked} onChange={e => !disabled && onChange(e.target.checked)} />
        <div className={[
          track, 'rounded-full transition-all duration-200',
          checked ? 'bg-sage-500 shadow-glow-sage' : 'bg-midnight-600',
        ].join(' ')} />
        <div className={[
          thumb, 'absolute left-0.5 bg-white rounded-full shadow transition-transform duration-200',
          checked ? translate : 'translate-x-0',
        ].join(' ')} />
      </div>
      {(label || description) && (
        <div>
          {label && <p className="text-sm font-medium text-charcoal-100">{label}</p>}
          {description && <p className="text-xs text-charcoal-500 mt-0.5">{description}</p>}
        </div>
      )}
    </label>
  );
};
export default Toggle;


================================================================
FILE: ./components/shared/Tooltip.tsx
================================================================

'use client';
import React, { useState } from 'react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const positionClasses = {
  top:    'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left:   'right-full top-1/2 -translate-y-1/2 mr-2',
  right:  'left-full top-1/2 -translate-y-1/2 ml-2',
};

export const Tooltip: React.FC<TooltipProps> = ({ content, children, position = 'top' }) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative inline-flex" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      {visible && (
        <div className={`absolute z-50 ${positionClasses[position]} pointer-events-none`}>
          <div className="bg-midnight-700 border border-midnight-600 text-charcoal-100 text-xs rounded-lg px-3 py-1.5 whitespace-nowrap shadow-lg">
            {content}
          </div>
        </div>
      )}
    </div>
  );
};
export default Tooltip;


================================================================
FILE: ./components/trade/AssetPairSelector.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface Pair { base: string; quote: string; price: number; change: number; iconBg: string; }

const PAIRS: Pair[] = [
  { base: 'BTC',  quote: 'USDT', price: 67240,  change: 1.83,  iconBg: '#F7931A' },
  { base: 'ETH',  quote: 'USDT', price: 3518.9, change: -0.72, iconBg: '#627EEA' },
  { base: 'RETA', quote: 'USDT', price: 2.847,  change: 5.32,  iconBg: '#10b981' },
  { base: 'GLDT', quote: 'USDT', price: 1924.6, change: 0.91,  iconBg: '#f59e0b' },
  { base: 'BNB',  quote: 'USDT', price: 412.3,  change: 2.14,  iconBg: '#F3BA2F' },
];

interface AssetPairSelectorProps {
  selected: Pair;
  onSelect: (pair: Pair) => void;
}

export const AssetPairSelector: React.FC<AssetPairSelectorProps> = ({ selected, onSelect }) => {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const isPos = selected.change >= 0;

  const filtered = PAIRS.filter(p =>
    `${p.base}${p.quote}`.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-3 border-b border-midnight-700 w-full hover:bg-midnight-800/40 transition-colors">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: selected.iconBg }}>
          {selected.base[0]}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-base font-bold text-charcoal-50">{selected.base}</span>
          <span className="text-sm text-charcoal-500">/ {selected.quote}</span>
          <ChevronDown className="w-4 h-4 text-charcoal-600" />
        </div>
        <div className="ml-auto text-right">
          <p className="text-sm font-semibold font-mono text-charcoal-100">${selected.price.toLocaleString()}</p>
          <p className={`text-xs font-medium ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPos ? '+' : ''}{selected.change.toFixed(2)}%
          </p>
        </div>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-charcoal-900/80 backdrop-blur-sm">
          <div className="bg-midnight-900 border-b border-midnight-700 px-4 pt-12 pb-3">
            <div className="flex items-center gap-2 bg-midnight-800 rounded-xl px-3 border border-midnight-600" style={{ height: '44px' }}>
              <Search className="w-4 h-4 text-charcoal-600" />
              <input autoFocus value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search pairs…" className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map(pair => (
              <button key={`${pair.base}${pair.quote}`}
                onClick={() => { onSelect(pair); setOpen(false); setQ(''); }}
                className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-midnight-800 transition-colors border-b border-midnight-800/60">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: pair.iconBg }}>
                  {pair.base[0]}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-charcoal-100">{pair.base}/{pair.quote}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-charcoal-200">${pair.price.toLocaleString()}</p>
                  <p className={`text-xs ${pair.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {pair.change >= 0 ? '+' : ''}{pair.change.toFixed(2)}%
                  </p>
                </div>
              </button>
            ))}
          </div>
          <button onClick={() => setOpen(false)} className="p-5 text-sm text-charcoal-500 border-t border-midnight-700">Cancel</button>
        </div>
      )}
    </>
  );
};
export default AssetPairSelector;


================================================================
FILE: ./components/trade/BuySellPanel.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { OrderTypeSelector, OrderType } from './OrderTypeSelector';

interface BuySellPanelProps {
  side: 'buy' | 'sell';
  baseSymbol: string;
  quoteSymbol: string;
  marketPrice: number;
  availableBalance: number;
  onSubmit: (order: { side: string; type: OrderType; price: number; amount: number }) => void;
}

const PCT_BUTTONS = [25, 50, 75, 100];

export const BuySellPanel: React.FC<BuySellPanelProps> = ({
  side, baseSymbol, quoteSymbol, marketPrice, availableBalance, onSubmit,
}) => {
  const [orderType, setOrderType] = useState<OrderType>('limit');
  const [price, setPrice] = useState(marketPrice.toString());
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const isBuy = side === 'buy';
  const execPrice = orderType === 'market' ? marketPrice : +price || 0;
  const total = execPrice * (+amount || 0);
  const maxAmount = isBuy ? availableBalance / execPrice : availableBalance;

  const setPct = (pct: number) => setAmount(((maxAmount * pct) / 100).toFixed(6));

  const handleSubmit = async () => {
    if (!amount || +amount <= 0) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    onSubmit({ side, type: orderType, price: execPrice, amount: +amount });
    setAmount('');
    setLoading(false);
  };

  return (
    <div className="flex flex-col gap-3 p-4">
      <OrderTypeSelector active={orderType} onChange={setOrderType} />

      {/* Available */}
      <div className="flex items-center justify-between text-xs text-charcoal-500 px-1">
        <span>Available</span>
        <span className="font-mono text-charcoal-300">
          {availableBalance.toFixed(4)} {isBuy ? quoteSymbol : baseSymbol}
        </span>
      </div>

      {/* Price input (hidden for market orders) */}
      {orderType !== 'market' && (
        <Input
          label={orderType === 'stop-limit' ? 'Stop Price' : 'Price'}
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
          rightElement={<span className="text-xs text-charcoal-500 font-mono">{quoteSymbol}</span>}
        />
      )}

      {/* Amount input */}
      <Input
        label="Amount"
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="0.00"
        rightElement={<span className="text-xs text-charcoal-500 font-mono">{baseSymbol}</span>}
      />

      {/* Percentage buttons */}
      <div className="flex gap-1.5">
        {PCT_BUTTONS.map(pct => (
          <button key={pct} onClick={() => setPct(pct)}
            className="flex-1 py-1.5 rounded-lg text-xs font-medium text-charcoal-500 bg-midnight-800 border border-midnight-700 hover:border-midnight-500 hover:text-charcoal-300 transition-all active:scale-95">
            {pct}%
          </button>
        ))}
      </div>

      {/* Total */}
      <div className="flex items-center justify-between px-1 py-2 rounded-xl bg-midnight-800/50 border border-midnight-700/50">
        <span className="text-xs text-charcoal-500">Total</span>
        <span className="text-sm font-semibold font-mono text-charcoal-200">
          {total > 0 ? total.toFixed(2) : '—'} <span className="text-xs text-charcoal-500">{quoteSymbol}</span>
        </span>
      </div>

      {/* Submit */}
      <Button
        fullWidth size="lg" loading={loading}
        onClick={handleSubmit}
        disabled={!amount || +amount <= 0}
        className={isBuy
          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
          : 'bg-red-600 hover:bg-red-500 text-white'
        }
      >
        {isBuy ? `Buy ${baseSymbol}` : `Sell ${baseSymbol}`}
      </Button>
    </div>
  );
};
export default BuySellPanel;


================================================================
FILE: ./components/trade/OrderBook.tsx
================================================================

'use client';
import React, { useState } from 'react';

interface OrderBookProps { basePrice: number; }

function genOrders(base: number, count: number, up: boolean) {
  return Array.from({ length: count }, (_, i) => {
    const offset = (i + 1) * (base * 0.0003);
    const price = up ? base + offset : base - offset;
    const size = +(Math.random() * 2 + 0.05).toFixed(4);
    return { price: +price.toFixed(2), size, total: +(price * size).toFixed(2) };
  });
}

export const OrderBook: React.FC<OrderBookProps> = ({ basePrice }) => {
  const [view, setView] = useState<'both' | 'bids' | 'asks'>('both');
  const asks = genOrders(basePrice, 8, true).reverse();
  const bids = genOrders(basePrice, 8, false);
  const maxTotal = Math.max(...[...asks, ...bids].map(o => o.total));

  const Row = ({ order, side }: { order: typeof asks[0]; side: 'ask' | 'bid' }) => (
    <div className="relative flex items-center justify-between px-3 py-0.5 text-xs font-mono">
      <div className="absolute inset-0 rounded" style={{
        background: side === 'ask' ? 'rgba(239,68,68,0.08)' : 'rgba(16,185,129,0.08)',
        width: `${(order.total / maxTotal) * 100}%`,
        right: 0, left: 'auto',
      }} />
      <span className={side === 'ask' ? 'text-red-400 z-10' : 'text-emerald-400 z-10'}>{order.price.toLocaleString()}</span>
      <span className="text-charcoal-400 z-10">{order.size}</span>
      <span className="text-charcoal-500 z-10">{order.total.toLocaleString()}</span>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-midnight-700">
        <span className="text-xs font-semibold text-charcoal-300">Order Book</span>
        <div className="flex gap-1">
          {(['both', 'bids', 'asks'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${view === v ? 'bg-midnight-600 text-charcoal-100' : 'text-charcoal-600 hover:text-charcoal-400'}`}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Column labels */}
      <div className="flex items-center justify-between px-3 py-1 text-[10px] text-charcoal-600 uppercase tracking-wider">
        <span>Price (USDT)</span><span>Size</span><span>Total</span>
      </div>

      {/* Asks */}
      {view !== 'bids' && (
        <div className="flex flex-col gap-0.5 pb-1">
          {asks.map((o, i) => <Row key={i} order={o} side="ask" />)}
        </div>
      )}

      {/* Spread */}
      <div className="flex items-center justify-center gap-2 py-1.5 border-y border-midnight-700 bg-midnight-800/40">
        <span className="text-sm font-bold font-mono text-charcoal-100">${basePrice.toLocaleString()}</span>
        <span className="text-[10px] text-charcoal-600">Spread {(basePrice * 0.0003).toFixed(2)}</span>
      </div>

      {/* Bids */}
      {view !== 'asks' && (
        <div className="flex flex-col gap-0.5 pt-1">
          {bids.map((o, i) => <Row key={i} order={o} side="bid" />)}
        </div>
      )}
    </div>
  );
};
export default OrderBook;


================================================================
FILE: ./components/trade/OrderHistory.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Badge } from '@/components/shared/Badge';
import { EmptyState } from '@/components/shared/EmptyState';
import { ClipboardList } from 'lucide-react';

type HistTab = 'open' | 'history';

interface Order {
  id: string; pair: string; side: 'buy' | 'sell'; type: string;
  price: number; amount: number; filled: number; status: 'open' | 'filled' | 'cancelled';
  time: string;
}

const MOCK_ORDERS: Order[] = [
  { id: '1', pair: 'BTC/USDT', side: 'buy',  type: 'Limit', price: 66000, amount: 0.05, filled: 0,    status: 'open',      time: '14:22:10' },
  { id: '2', pair: 'ETH/USDT', side: 'sell', type: 'Market',price: 3520,  amount: 1.2,  filled: 1.2,  status: 'filled',    time: '13:55:04' },
  { id: '3', pair: 'BNB/USDT', side: 'buy',  type: 'Limit', price: 405,   amount: 2,    filled: 0,    status: 'cancelled', time: '12:10:33' },
];

export const OrderHistory: React.FC = () => {
  const [tab, setTab] = useState<HistTab>('open');
  const visible = tab === 'open'
    ? MOCK_ORDERS.filter(o => o.status === 'open')
    : MOCK_ORDERS.filter(o => o.status !== 'open');

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-1 px-4 py-2 border-b border-midnight-700">
        {(['open', 'history'] as HistTab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === t ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
            {t === 'open' ? 'Open Orders' : 'History'}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState icon={<ClipboardList className="w-6 h-6" />} title="No orders" description="Your orders will appear here" className="py-8" />
      ) : (
        <div className="divide-y divide-midnight-800">
          {visible.map(order => (
            <div key={order.id} className="px-4 py-3">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold ${order.side === 'buy' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {order.side.toUpperCase()}
                  </span>
                  <span className="text-xs text-charcoal-300 font-semibold">{order.pair}</span>
                  <Badge variant="default" size="sm">{order.type}</Badge>
                </div>
                <Badge variant={order.status === 'open' ? 'info' : order.status === 'filled' ? 'success' : 'default'} size="sm">
                  {order.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-charcoal-500 font-mono">
                <span>${order.price.toLocaleString()}</span>
                <span>{order.amount} ({((order.filled / order.amount) * 100).toFixed(0)}% filled)</span>
                <span>{order.time}</span>
              </div>
              {order.status === 'open' && (
                <button className="mt-2 text-xs text-red-400 hover:text-red-300 transition-colors">Cancel order</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default OrderHistory;


================================================================
FILE: ./components/trade/OrderTypeSelector.tsx
================================================================

'use client';
import React from 'react';

export type OrderType = 'market' | 'limit' | 'stop-limit';

interface OrderTypeSelectorProps { active: OrderType; onChange: (t: OrderType) => void; }

const types: { id: OrderType; label: string }[] = [
  { id: 'market',     label: 'Market' },
  { id: 'limit',      label: 'Limit' },
  { id: 'stop-limit', label: 'Stop-Limit' },
];

export const OrderTypeSelector: React.FC<OrderTypeSelectorProps> = ({ active, onChange }) => (
  <div className="flex gap-1 px-4 py-2">
    {types.map(t => (
      <button key={t.id} onClick={() => onChange(t.id)}
        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
          active === t.id
            ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30'
            : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent'
        }`}>
        {t.label}
      </button>
    ))}
  </div>
);
export default OrderTypeSelector;


================================================================
FILE: ./components/trade/RecentTrades.tsx
================================================================

'use client';
import React from 'react';

interface Trade { price: number; size: number; time: string; side: 'buy' | 'sell'; }

function genTrades(base: number, count: number): Trade[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const side = Math.random() > 0.5 ? 'buy' : 'sell';
    const price = base + (Math.random() - 0.5) * base * 0.002;
    const size = +(Math.random() * 1.5 + 0.01).toFixed(4);
    const d = new Date(now - i * 8000);
    return { price: +price.toFixed(2), size, time: `${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}:${d.getSeconds().toString().padStart(2,'0')}`, side };
  });
}

interface RecentTradesProps { basePrice: number; }

export const RecentTrades: React.FC<RecentTradesProps> = ({ basePrice }) => {
  const trades = genTrades(basePrice, 20);
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2 border-b border-midnight-700">
        <span className="text-xs font-semibold text-charcoal-300">Recent Trades</span>
      </div>
      <div className="flex items-center justify-between px-3 py-1 text-[10px] text-charcoal-600 uppercase tracking-wider">
        <span>Price</span><span>Size</span><span>Time</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {trades.map((t, i) => (
          <div key={i} className="flex items-center justify-between px-3 py-0.5 text-xs font-mono">
            <span className={t.side === 'buy' ? 'text-emerald-400' : 'text-red-400'}>{t.price.toLocaleString()}</span>
            <span className="text-charcoal-400">{t.size}</span>
            <span className="text-charcoal-600">{t.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default RecentTrades;


================================================================
FILE: ./components/trade/TradeInterface.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { AssetPairSelector } from './AssetPairSelector';
import { PriceChart } from '@/components/markets/PriceChart';
import { OrderBook } from './OrderBook';
import { RecentTrades } from './RecentTrades';
import { BuySellPanel } from './BuySellPanel';
import { OrderHistory } from './OrderHistory';
import { useToast } from '@/components/shared/ToastContainer';

type TradeTab = 'chart' | 'orderbook' | 'trades';
type BuySell  = 'buy' | 'sell';

const INITIAL_PAIR = { base: 'BTC', quote: 'USDT', price: 67240, change: 1.83, iconBg: '#F7931A' };

export const TradeInterface: React.FC = () => {
  const toast = useToast();
  const [pair, setPair] = useState(INITIAL_PAIR);
  const [tab, setTab] = useState<TradeTab>('chart');
  const [buySell, setBuySell] = useState<BuySell>('buy');

  const handleOrder = (order: { side: string; type: string; price: number; amount: number }) => {
    toast.success(
      `${order.side.toUpperCase()} Order Placed`,
      `${order.amount} ${pair.base} @ $${order.price.toLocaleString()}`
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Pair selector */}
      <AssetPairSelector selected={pair} onSelect={setPair} />

      {/* Data tabs */}
      <div className="flex items-center gap-1 px-4 py-2 border-b border-midnight-700">
        {(['chart', 'orderbook', 'trades'] as TradeTab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === t ? 'bg-sage-500/20 text-sage-300 border border-sage-500/30' : 'text-charcoal-500 hover:text-charcoal-300'}`}>
            {t === 'orderbook' ? 'Order Book' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Data panel */}
      <div className="border-b border-midnight-700">
        {tab === 'chart'     && <div className="py-3"><PriceChart symbol={pair.base} currentPrice={pair.price} change24h={pair.change} /></div>}
        {tab === 'orderbook' && <div className="h-80"><OrderBook basePrice={pair.price} /></div>}
        {tab === 'trades'    && <div className="h-80"><RecentTrades basePrice={pair.price} /></div>}
      </div>

      {/* Buy / Sell toggle */}
      <div className="flex gap-1 p-4 pb-2">
        {(['buy', 'sell'] as BuySell[]).map(s => (
          <button key={s} onClick={() => setBuySell(s)}
            className={[
              'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              buySell === s && s === 'buy'  ? 'bg-emerald-600 text-white' :
              buySell === s && s === 'sell' ? 'bg-red-600 text-white' :
              'bg-midnight-800 text-charcoal-500 border border-midnight-700',
            ].join(' ')}>
            {s.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Buy/Sell panel */}
      <BuySellPanel
        side={buySell}
        baseSymbol={pair.base}
        quoteSymbol={pair.quote}
        marketPrice={pair.price}
        availableBalance={buySell === 'buy' ? 12_480.50 : 0.186}
        onSubmit={handleOrder}
      />

      {/* Order history */}
      <div className="mt-2 border-t border-midnight-700">
        <OrderHistory />
      </div>
    </div>
  );
};
export default TradeInterface;


================================================================
FILE: ./components/wallet/AddressBook.tsx
================================================================



================================================================
FILE: ./components/wallet/ConvertSwap.tsx
================================================================



================================================================
FILE: ./components/wallet/DepositModal.tsx
================================================================



================================================================
FILE: ./components/wallet/FundingWallet.tsx
================================================================



================================================================
FILE: ./components/wallet/SpotWallet.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Toggle } from '@/components/shared/Toggle';
import { Badge } from '@/components/shared/Badge';

interface WalletAsset {
  id: string; symbol: string; name: string; iconBg: string; iconText: string;
  balance: number; usdValue: number; change24h: number;
}

const ASSETS: WalletAsset[] = [
  { id: 'usdt', symbol: 'USDT', name: 'Tether',             iconBg: '#26A17B', iconText: '₮',  balance: 12_480.50, usdValue: 12_480.50, change24h: 0 },
  { id: 'btc',  symbol: 'BTC',  name: 'Bitcoin',             iconBg: '#F7931A', iconText: '₿',  balance: 0.186,     usdValue: 12_506.64, change24h: 1.83 },
  { id: 'eth',  symbol: 'ETH',  name: 'Ethereum',            iconBg: '#627EEA', iconText: 'Ξ',  balance: 2.45,      usdValue: 8_621.31,  change24h: -0.72 },
  { id: 'reta', symbol: 'RETA', name: 'Real Estate Token A', iconBg: '#10b981', iconText: 'RE', balance: 840,       usdValue: 2_391.48,  change24h: 5.32 },
  { id: 'gldt', symbol: 'GLDT', name: 'Gold Token',          iconBg: '#f59e0b', iconText: 'Au', balance: 0.5,       usdValue: 962.30,    change24h: 0.91 },
];

interface SpotWalletProps {
  onAssetPress: (id: string) => void;
}

export const SpotWallet: React.FC<SpotWalletProps> = ({ onAssetPress }) => {
  const [query, setQuery] = useState('');
  const [hideSmall, setHideSmall] = useState(false);

  const filtered = ASSETS
    .filter(a => !hideSmall || a.usdValue >= 1)
    .filter(a => a.symbol.toLowerCase().includes(query.toLowerCase()) || a.name.toLowerCase().includes(query.toLowerCase()));

  const totalUSD = ASSETS.reduce((s, a) => s + a.usdValue, 0);

  return (
    <div className="px-4 mt-4">
      {/* Search */}
      <div className="flex items-center gap-2 bg-midnight-800/60 border border-midnight-600 rounded-xl px-3 mb-3" style={{ height: '44px' }}>
        <Search className="w-4 h-4 text-charcoal-600" />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search assets…"
          className="flex-1 bg-transparent text-sm text-charcoal-100 placeholder:text-charcoal-600 outline-none" />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-3">
        <Toggle checked={hideSmall} onChange={setHideSmall} label="Hide small balances" size="sm" />
        <span className="text-xs text-charcoal-600">{filtered.length} assets</span>
      </div>

      {/* Asset rows */}
      <div className="space-y-1">
        {filtered.map(asset => {
          const isPos = asset.change24h >= 0;
          const pct = (asset.usdValue / totalUSD) * 100;
          return (
            <button key={asset.id} onClick={() => onAssetPress(asset.id)}
              className="flex items-center gap-3 w-full px-3 py-3.5 rounded-2xl bg-midnight-800/50 border border-midnight-700/50 hover:border-midnight-600 transition-all active:scale-[0.98]">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: asset.iconBg }}>
                {asset.iconText}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-semibold text-charcoal-100">{asset.symbol}</p>
                <p className="text-xs text-charcoal-600 truncate">{asset.balance.toLocaleString()} {asset.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold font-mono text-charcoal-200">${asset.usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                {asset.change24h !== 0 && (
                  <span className={`text-xs ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
                    {isPos ? '+' : ''}{asset.change24h.toFixed(2)}%
                  </span>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-charcoal-700 flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default SpotWallet;


================================================================
FILE: ./components/wallet/TransactionDetail.tsx
================================================================



================================================================
FILE: ./components/wallet/TransactionHistory.tsx
================================================================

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


================================================================
FILE: ./components/wallet/TransactionRow.tsx
================================================================



================================================================
FILE: ./components/wallet/WalletOverview.tsx
================================================================

'use client';
import React, { useState } from 'react';
import { Eye, EyeOff, ArrowDownLeft, ArrowUpRight, RefreshCw, History } from 'lucide-react';
import { Button } from '@/components/shared/Button';

interface WalletOverviewProps {
  spotBalance: number;
  fundingBalance: number;
  pnl24h: number;
  onDeposit: () => void;
  onWithdraw: () => void;
  onTransfer: () => void;
  onHistory: () => void;
}

const fmt = (n: number) => new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export const WalletOverview: React.FC<WalletOverviewProps> = ({
  spotBalance, fundingBalance, pnl24h, onDeposit, onWithdraw, onTransfer, onHistory,
}) => {
  const [visible, setVisible] = useState(true);
  const total = spotBalance + fundingBalance;
  const isPos = pnl24h >= 0;
  const mask = (s: string) => visible ? s : '••••••';

  return (
    <div className="mx-4 mt-4 rounded-3xl overflow-hidden border border-sage-500/20"
      style={{ background: 'linear-gradient(135deg, rgba(30,51,43,0.6) 0%, rgba(15,29,47,0.7) 100%)', backdropFilter: 'blur(20px)' }}>
      <div className="h-px bg-gradient-to-r from-transparent via-sage-500/50 to-transparent" />
      <div className="px-5 pt-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs text-charcoal-500 uppercase tracking-widest font-medium">Total Balance</span>
          <button onClick={() => setVisible(v => !v)} className="w-8 h-8 flex items-center justify-center rounded-lg text-charcoal-500 hover:text-charcoal-300 hover:bg-midnight-800/60 transition-all">
            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
        </div>

        <p className="text-4xl font-bold font-mono text-charcoal-50 mb-1">{mask(fmt(total))}</p>
        <p className="text-sm text-charcoal-500 mb-1">USDT</p>
        <p className={`text-sm font-medium ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
          {isPos ? '+' : ''}{mask(fmt(pnl24h))} USDT (24h)
        </p>

        {/* Wallet breakdown */}
        <div className="grid grid-cols-2 gap-2 mt-4 mb-5">
          {[
            { label: 'Spot Wallet',    val: spotBalance },
            { label: 'Funding Wallet', val: fundingBalance },
          ].map(w => (
            <div key={w.label} className="bg-midnight-800/50 rounded-2xl px-3 py-2.5">
              <p className="text-xs text-charcoal-500 mb-1">{w.label}</p>
              <p className="text-sm font-semibold font-mono text-charcoal-200">{mask(fmt(w.val))} <span className="text-xs text-charcoal-600">USDT</span></p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: 'Deposit',  icon: <ArrowDownLeft className="w-4 h-4" />, fn: onDeposit,  cls: 'bg-azure-600/80 hover:bg-azure-600 text-white' },
            { label: 'Withdraw', icon: <ArrowUpRight className="w-4 h-4" />,  fn: onWithdraw, cls: 'bg-amber-600/80 hover:bg-amber-600 text-white' },
            { label: 'Transfer', icon: <RefreshCw className="w-4 h-4" />,     fn: onTransfer, cls: 'bg-violet-600/80 hover:bg-violet-600 text-white' },
            { label: 'History',  icon: <History className="w-4 h-4" />,       fn: onHistory,  cls: 'bg-midnight-700 hover:bg-midnight-600 text-charcoal-300 border border-midnight-600' },
          ].map(btn => (
            <button key={btn.label} onClick={btn.fn}
              className={`flex flex-col items-center gap-1 py-2.5 rounded-2xl text-xs font-medium transition-all active:scale-95 ${btn.cls}`}>
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
export default WalletOverview;


================================================================
FILE: ./components/wallet/WithdrawModal.tsx
================================================================



================================================================
FILE: ./components/web3/ConnectedWalletCard.tsx
================================================================



================================================================
FILE: ./components/web3/NetworkSelector.tsx
================================================================



================================================================
FILE: ./components/web3/WalletConnectButton.tsx
================================================================



================================================================
FILE: ./components/web3/WalletSelectionModal.tsx
================================================================



================================================================
FILE: ./design-system/animations/keyframes.ts
================================================================



================================================================
FILE: ./design-system/animations/page-transitions.ts
================================================================

export const pageTransitions = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 }
  },
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
    transition: { duration: 0.4, ease: 'easeOut' }
  }
} as const;


================================================================
FILE: ./design-system/animations/transitions.ts
================================================================

export const transitions = {
  instant: '0ms',
  fastest: '75ms',
  faster: '100ms',
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  easings: {
    linear: 'linear',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  }
} as const;


================================================================
FILE: ./design-system/breakpoints/index.ts
================================================================

export const breakpoints = {
  xs: '320px',
  sm: '375px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const;


================================================================
FILE: ./design-system/index.ts
================================================================

import { colors } from './tokens/colors';
import { gradients } from './tokens/gradients';
import { borders } from './tokens/borders';
import { typeScale } from './typography/type-scale';
import { fontFamilies } from './typography/font-family';
import { letterSpacing } from './typography/letter-spacing';
import { spacing } from './spacing/scale';
import { containers } from './spacing/containers';
import { safeAreas } from './spacing/safe-areas';
import { breakpoints } from './breakpoints';
import { shadows } from './shadows/elevation';
import { glows } from './shadows/glows';
import { transitions } from './animations/transitions';
import { pageTransitions } from './animations/page-transitions';

export const ds = {
  tokens: { colors, gradients, borders },
  typography: { typeScale, fontFamilies, letterSpacing },
  spacing: { ...spacing, containers, safeAreas },
  breakpoints,
  shadows: { ...shadows, glows },
  animations: { transitions, pageTransitions },
};

export default ds;


================================================================
FILE: ./design-system/shadows/elevation.ts
================================================================

export const shadows = {
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  glowSage: '0 0 20px rgba(113, 156, 138, 0.3)',
} as const;


================================================================
FILE: ./design-system/shadows/glows.ts
================================================================

export const glows = {
  sage: '0 0 20px rgba(113, 156, 138, 0.3)',
  azure: '0 0 20px rgba(59, 130, 246, 0.3)',
  emerald: '0 0 20px rgba(16, 185, 129, 0.3)',
  amber: '0 0 20px rgba(245, 158, 11, 0.3)',
  violet: '0 0 20px rgba(139, 92, 246, 0.3)',
} as const;


================================================================
FILE: ./design-system/spacing/containers.ts
================================================================

export const containers = {
  mobile: { maxWidth: '448px', padding: '16px' },
  tablet: { maxWidth: '672px', padding: '24px' },
  desktop: { maxWidth: '896px', padding: '32px' },
} as const;


================================================================
FILE: ./design-system/spacing/safe-areas.ts
================================================================

export const safeAreas = {
  top: 'env(safe-area-inset-top)',
  bottom: 'env(safe-area-inset-bottom)',
  left: 'env(safe-area-inset-left)',
  right: 'env(safe-area-inset-right)',
  minTouchTarget: '44px',
} as const;


================================================================
FILE: ./design-system/spacing/scale.ts
================================================================

export const spacing = {
  0: '0px',
  0.5: '4px',
  1: '8px',
  2: '16px',
  3: '24px',
  4: '32px',
  6: '48px',
  8: '64px',
} as const;


================================================================
FILE: ./design-system/tokens/borders.ts
================================================================

export const borders = {
  glass: '1px solid rgba(113, 156, 138, 0.2)',
  active: '1px solid #719c8a',
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  }
} as const;


================================================================
FILE: ./design-system/tokens/colors.ts
================================================================

export const colors = {
  sage: {
    50: '#f7f9f8', 100: '#eef2f0', 200: '#d4e0d9', 300: '#bacedc',
    400: '#8fb5a3', 500: '#719c8a', 600: '#5a8171', 700: '#47675a',
    800: '#2f4d42', 900: '#1e332b',
  },
  midnight: {
    50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8',
    400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68',
    800: '#1e3a5a', 900: '#0f1d2f',
  },
  azure: {
    50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
    400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
    800: '#1e40af', 900: '#1e3a8a',
  },
  status: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
    pending: '#fbbf24',
  }
} as const;


================================================================
FILE: ./design-system/tokens/gradients.ts
================================================================

export const gradients = {
  primary: 'linear-gradient(135deg, #111827 0%, #0f1d2f 100%)',
  card: 'linear-gradient(135deg, rgba(30, 51, 43, 0.3) 0%, rgba(15, 29, 47, 0.3) 100%)',
  accent: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
  sage: 'linear-gradient(135deg, #719c8a 0%, #2f4d42 100%)',
} as const;


================================================================
FILE: ./design-system/typography/font-family.ts
================================================================

export const fontFamilies = {
  sans: "'Inter', -apple-system, sans-serif",
  mono: "'JetBrains Mono', monospace",
} as const;


================================================================
FILE: ./design-system/typography/letter-spacing.ts
================================================================

export const letterSpacing = {
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
} as const;


================================================================
FILE: ./design-system/typography/line-height.ts
================================================================

export const lineHeights = {
  tight: 1.2,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
} as const;


================================================================
FILE: ./design-system/typography/type-scale.ts
================================================================

export const typeScale = {
  display: { lg: '3.052rem', md: '2.441rem', sm: '1.953rem' },
  h1: '1.563rem',
  h2: '1.25rem',
  h3: '1rem',
  h4: '0.8rem',
  body: { lg: '1rem', md: '0.875rem', sm: '0.75rem', xs: '0.625rem' },
} as const;


================================================================
FILE: ./lib/utils/calculations.ts
================================================================



================================================================
FILE: ./lib/utils/constants.ts
================================================================



================================================================
FILE: ./lib/utils/formatting.ts
================================================================



================================================================
FILE: ./lib/utils/index.ts
================================================================



================================================================
FILE: ./lib/utils/validation.ts
================================================================



================================================================
FILE: ./lib/web3/contracts.ts
================================================================



================================================================
FILE: ./lib/web3/networks.ts
================================================================



================================================================
FILE: ./lib/web3/providers.ts
================================================================



================================================================
FILE: ./lib/web3/utils.ts
================================================================



================================================================
FILE: ./next-env.d.ts
================================================================

/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/building-your-application/configuring/typescript for more information.


================================================================
FILE: ./next.config.js
================================================================

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

module.exports = nextConfig


================================================================
FILE: ./postcss.config.js
================================================================

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}


================================================================
FILE: ./store/alertsStore.ts
================================================================



================================================================
FILE: ./store/index.ts
================================================================



================================================================
FILE: ./store/positionsStore.ts
================================================================



================================================================
FILE: ./store/uiStore.ts
================================================================



================================================================
FILE: ./store/walletStore.ts
================================================================



================================================================
FILE: ./store/web3Store.ts
================================================================



================================================================
FILE: ./tailwind.config.js
================================================================

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './design-system/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f7f9f8', 100: '#eef2f0', 200: '#d4e0d9', 300: '#bacedc',
          400: '#8fb5a3', 500: '#719c8a', 600: '#5a8171', 700: '#47675a',
          800: '#2f4d42', 900: '#1e332b',
        },
        midnight: {
          50: '#f0f4f8', 100: '#d9e2ec', 200: '#bcccdc', 300: '#9fb3c8',
          400: '#829ab1', 500: '#627d98', 600: '#486581', 700: '#334e68',
          800: '#1e3a5a', 900: '#0f1d2f',
        },
        azure: {
          50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd',
          400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8',
          800: '#1e40af', 900: '#1e3a8a',
        },
        charcoal: {
          50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db',
          400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151',
          800: '#1f2937', 900: '#111827',
        },
        asset: {
          estate: '#10b981',
          commodities: '#f59e0b',
          bonds: '#3b82f6',
          equities: '#8b5cf6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '0.5': '4px',
        '1.5': '12px',
        '2.5': '20px',
        '3.5': '28px',
      },
      boxShadow: {
        'glow-sage': '0 0 20px rgba(113, 156, 138, 0.3)',
        'glow-azure': '0 0 20px rgba(59, 130, 246, 0.3)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-amber': '0 0 20px rgba(245, 158, 11, 0.3)',
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-in-up 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        'fade-in': { 'from': { opacity: '0' }, 'to': { opacity: '1' } },
        'slide-in-up': {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}


================================================================
FILE: ./types/alerts.ts
================================================================



================================================================
FILE: ./types/asset.ts
================================================================



================================================================
FILE: ./types/index.ts
================================================================



================================================================
FILE: ./types/positions.ts
================================================================



================================================================
FILE: ./types/trade.ts
================================================================



================================================================
FILE: ./types/ui.ts
================================================================



================================================================
FILE: ./types/wallet.ts
================================================================



================================================================
FILE: ./types/web3.d.ts
================================================================

