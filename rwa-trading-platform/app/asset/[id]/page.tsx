'use client';
import { useParams, useRouter } from 'next/navigation';
import { AssetDetailPage } from '@/components/markets/AssetDetailPage';
import type { Asset } from '@/components/home/AssetListItem';
import { MOCK_ASSETS_MAP as MOCK_ASSETS } from '@/lib/mock-data';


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
