import HomeHeader from './HomeHeader';
import BalanceCard from './BalanceCard';
import QuickActions from './QuickActions';
import PromoBanner from './PromoBanner';
import AssetListItem from './AssetListItem';

export default function HomeScreen() {
  return (
    <main className="min-h-screen bg-page">
      <HomeHeader />
      <BalanceCard />
      <QuickActions />
      <PromoBanner />
      <div className="px-4">
        <h2 className="text-sm font-semibold text-charcoal-50 mb-2">Trending Assets</h2>
        <AssetListItem
          symbol="BTC"
          name="Bitcoin"
          icon="₿"
          price={43567.89}
          fiatPrice={3600000}
          change24h={5.67}
        />
        <AssetListItem
          symbol="ETH"
          name="Ethereum"
          icon="Ξ"
          price={2345.67}
          fiatPrice={195000}
          change24h={-2.34}
        />
        <AssetListItem
          symbol="LNC"
          name="Linaz Chain"
          icon="⚡"
          price={1.23}
          fiatPrice={101}
          change24h={0.45}
        />
      </div>
    </main>
  );
}
