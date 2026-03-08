'use client';
import React, { useState, useMemo } from 'react';
import { Maximize2 } from 'lucide-react';
import tokens from '@/design-system/tailwind-tokens';
import tokens from '@/design-system/tailwind-tokens';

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

  const color = isPositive ? tokens.colors.status.success : tokens.colors.status.error;
  const colorFaint = isPositive ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)'; // derived from tokens.colors.status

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
