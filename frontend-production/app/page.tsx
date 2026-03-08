import { BalanceCard } from '@/components/home/BalanceCard';
import { QuickActions } from '@/components/home/QuickActions';
import { PromoBanner } from '@/components/home/PromoBanner';
import { AssetListItem } from '@/components/home/AssetListItem';

const assets = [
  { symbol: 'PAXG', name: 'Paxos Gold', icon: '🪙', price: 2654.32, change24h: 1.24 },
  { symbol: 'USDY', name: 'Ondo US Dollar', icon: '💵', price: 1.00, change24h: 0.02 },
  { symbol: 'SLVR', name: 'Silver Token', icon: '🥈', price: 31.45, change24h: -0.45 },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <BalanceCard />
      <QuickActions />
      <PromoBanner />

      <div className="px-4 pt-4 pb-2 flex justify-between items-center">
        <h2 className="text-base font-semibold text-charcoal-50">Trending Assets</h2>
        <button className="text-sm text-azure-400 flex items-center gap-1">View All →</button>
      </div>

      <div className="bg-midnight-800/50">
        {assets.map((asset) => (
          <AssetListItem key={asset.symbol} {...asset} />
        ))}
      </div>
    </div>
  );
}
