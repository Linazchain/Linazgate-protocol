'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchAssets } from '@/lib/utils/api';
import Link from 'next/link';
import { useState } from 'react';

export default function Markets() {
  const { data: assets, isLoading } = useQuery({ queryKey: ['assets'], queryFn: fetchAssets });
  const [filter, setFilter] = useState('all');

  const filtered = assets?.filter((a: any) => 
    filter === 'all' || a.category.toLowerCase() === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">RWA Markets</h1>
      
      <div className="flex gap-2 mb-6">
        {['all', 'gold', 'real estate', 't-bills', 'luxury'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg capitalize ${
              filter === cat ? 'bg-sage-600 text-white' : 'bg-white text-silver-700 border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered?.map((asset: any) => (
            <AssetCard key={asset.tokenAddress} asset={asset} />
          ))}
        </div>
      )}
    </div>
  );
}

function AssetCard({ asset }: any) {
  return (
    <Link href={`/markets/${asset.tokenAddress}`}>
      <div className="bg-white p-6 rounded-xl border hover:border-sage-400 transition">
        <div className="flex justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold">{asset.symbol}</h3>
            <p className="text-sm text-silver-600">{asset.name}</p>
          </div>
          <LegitimacyBadge score={asset.legitimacyScore} risk={asset.riskLevel} />
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-silver-600">Category</span>
            <span className="font-medium">{asset.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-silver-600">24h Volume</span>
            <span className="font-medium">${asset.volume24h.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function LegitimacyBadge({ score, risk }: any) {
  const colors = {
    LOW: 'bg-green-100 text-green-700',
    MEDIUM: 'bg-yellow-100 text-yellow-700',
    HIGH: 'bg-red-100 text-red-700',
  };
  
  return (
    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[risk as keyof typeof colors]}`}>
      {score} / {risk}
    </div>
  );
}
