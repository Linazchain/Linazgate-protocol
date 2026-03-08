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
