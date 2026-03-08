'use client';
import tokens from '@/design-system/tailwind-tokens';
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
    <div className="flex flex-col min-h-screen" style={{ background: tokens.ui.gradients.appBg }}>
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
          background: tokens.ui.surfaces.overlay,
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
