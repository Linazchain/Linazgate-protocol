import React from 'react';
import { Menu, Search, Bell, Eye, TrendingUp, Gift, Users, Wallet, MoreHorizontal, X, ChevronRight } from 'lucide-react';

const Header = () => (
  <header className="header-container">
    <div className="flex items-center justify-between h-full">
      <button className="menu-button"><Menu size={20} /></button>
      <div className="tab-switcher">
        <button className="tab-button active">Trade</button>
        <button className="tab-button inactive">Markets</button>
        <button className="tab-button inactive">Discover</button>
      </div>
      <div className="header-icons">
        <button className="icon-button"><Search size={20} /></button>
        <button className="icon-button relative">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>
      </div>
    </div>
  </header>
);

const BalanceCard = () => (
  <div className="balance-card">
    <div className="balance-header">
      <span className="balance-label">Total Balance</span>
      <button className="visibility-toggle"><Eye size={18} /></button>
    </div>
    <div className="total-balance">$12,345.67</div>
    <div className="fiat-balance">≈ $12,345.67 USD</div>
    <div className="pnl-container">
      <span className="pnl-label">24h PnL</span>
      <span className="pnl-value positive">+$123.45</span>
      <span className="pnl-percentage positive">+1.23%</span>
    </div>
  </div>
);

const QuickActions = () => (
  <div className="quick-actions">
    {[
      { icon: Gift, label: 'Rewards', class: 'rewards' },
      { icon: Users, label: 'Referral', class: 'referral' },
      { icon: TrendingUp, label: 'Earn', class: 'earn' },
      { icon: Wallet, label: 'Deposit', class: 'deposit' },
      { icon: MoreHorizontal, label: 'More', class: 'more' }
    ].map(({ icon: Icon, label, class: className }) => (
      <button key={label} className="action-button">
        <div className={`action-icon ${className}`}>
          <Icon size={24} />
        </div>
        <span className="action-label">{label}</span>
      </button>
    ))}
  </div>
);

const PromoBanner = () => (
  <div className="promo-banner">
    <div className="banner-icon">🎁</div>
    <div className="banner-content">
      <div className="banner-title">Welcome Rewards</div>
      <div className="banner-description">Earn up to 100 USDT bonus</div>
    </div>
    <button className="banner-button">Join</button>
    <button className="banner-close"><X size={16} /></button>
    <div className="banner-indicators">
      <span className="indicator-dot active"></span>
      <span className="indicator-dot"></span>
      <span className="indicator-dot"></span>
    </div>
  </div>
);

const AssetCategories = () => (
  <div className="asset-categories">
    <div className="category-tabs">
      {['All', 'Real Estate', 'Commodities', 'Bonds', 'Equities'].map((cat, i) => (
        <button key={cat} className={`category-tab ${i === 0 ? 'active' : 'inactive'}`}>
          {cat}
        </button>
      ))}
    </div>
  </div>
);

const TrendingSection = () => (
  <>
    <div className="section-header">
      <h2 className="section-title">Trending Assets</h2>
      <button className="section-action">View All <ChevronRight size={16} /></button>
    </div>
    <div className="trending-tabs">
      <button className="trending-tab active">Gainers</button>
      <button className="trending-tab">Losers</button>
      <button className="trending-tab">Volume</button>
    </div>
  </>
);

const AssetRow = ({ symbol, name, price, fiatPrice, change, positive }: AssetRowProps) => (
  <div className="asset-row">
    <div className="asset-left">
      <div className="asset-icon">{symbol[0]}</div>
      <div className="asset-info">
        <span className="asset-symbol">{symbol}</span>
        <span className="asset-name">{name}</span>
      </div>
    </div>
    <div className="asset-right">
      <span className="asset-price">{price}</span>
      <span className="asset-fiat-price">{fiatPrice}</span>
      <span className={`asset-change ${positive ? 'positive' : 'negative'}`}>{change}</span>
    </div>
  </div>
);

export default function HomeScreen() {
  return (
    <main className="min-h-screen bg-gradient-primary">
      <Header />
      <BalanceCard />
      <QuickActions />
      <PromoBanner />
      <AssetCategories />
      <TrendingSection />
      <div className="mt-2">
        <AssetRow symbol="BTC" name="Bitcoin" price="$43,567" fiatPrice="$43.5k" change="+5.67%" positive />
        <AssetRow symbol="ETH" name="Ethereum" price="$2,345" fiatPrice="$2.3k" change="-2.34%" positive={false} />
        <AssetRow symbol="USDC" name="USD Coin" price="$1.00" fiatPrice="$1.00" change="+0.01%" positive />
      </div>
    </main>
  );
}

interface AssetRowProps {
  symbol: string;
  name: string;
  price: string;
  fiatPrice: string;
  change: string;
  positive: boolean;
}
