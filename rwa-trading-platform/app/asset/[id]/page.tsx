'use client';
/**
 * Asset Detail Screen
 *
 * All data from useMarketStore — getAssetById + full assets list.
 * Chart data generated from mock — replaced by API in Phase 8.
 *
 * Layout (scroll):
 *   PriceHeader → LineChart → TimeframeSelector →
 *   StatsGrid → AboutSection → RelatedAssets → BuySellPanel
 */
import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import {
  LineChart, TimeframeSelector, PriceHeader,
  StatsGrid, AboutSection, RelatedAssets, BuySellPanel,
} from '@/components/patterns/asset';
import { Spacer } from '@/components/primitives';
import { ErrorState } from '@/components/ui/ErrorState';
import { SkeletonAssetRow } from '@/components/ui/Skeleton';
import { useMarketStore } from '@/store';
import { generateChartData } from '@/lib/mock-data/charts';
import type { Timeframe, PricePoint } from '@/lib/mock-data/charts';

export default function AssetDetailPage() {
  const { id }      = useParams<{ id: string }>();
  const { assets }  = useMarketStore();

  const asset = assets.find(a => a.id === id);

  const [timeframe,  setTimeframe]  = useState<Timeframe>('1D');
  const [scrubPrice, setScrubPrice] = useState<number | null>(null);

  const chartData = useMemo(() => {
    if (!asset) return [];
    return generateChartData(asset.price.current, asset.price.changePct24h, timeframe);
  }, [asset, timeframe]);

  if (!asset) return <ErrorState title="Asset not found" description="This asset doesn't exist or has been delisted." />;

  const positive = (scrubPrice ?? asset.price.current) >= asset.price.open24h;

  const handleScrub = (price: number | null) => setScrubPrice(price);

  return (
    <div className="pb-8">
      {/* Price + identity */}
      <PriceHeader asset={asset} scrubPrice={scrubPrice} />

      {/* Chart */}
      <div className="px-4">
        <LineChart
          data={chartData}
          positive={positive}
          height={160}
          onScrub={handleScrub}
        />
      </div>
      <Spacer size="2" />

      {/* Timeframe */}
      <TimeframeSelector active={timeframe} onChange={setTimeframe} />
      <Spacer size="6" />

      {/* Stats */}
      <StatsGrid asset={asset} />
      <Spacer size="6" />

      {/* About */}
      <AboutSection asset={asset} />
      <Spacer size="6" />

      {/* Related */}
      <RelatedAssets current={asset} all={assets} />
      <Spacer size="6" />

      {/* Buy / Sell */}
      <BuySellPanel asset={asset} />
      <Spacer size="4" />
    </div>
  );
}
