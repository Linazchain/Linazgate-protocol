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
