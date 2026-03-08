'use client';
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

type Sentiment = 'bullish' | 'bearish' | 'neutral';

interface Analysis {
  id: string; title: string; analyst: string; firm: string;
  sentiment: Sentiment; assets: string[]; timeAgo: string; summary: string;
}

const ANALYSES: Analysis[] = [
  { id: '1', title: 'RWA Tokens Poised for Breakout as TradFi Adoption Accelerates', analyst: 'Sarah Chen', firm: 'BlockCapital', sentiment: 'bullish', assets: ['RETA', 'GLDT'], timeAgo: '3h ago', summary: 'On-chain activity and institutional flows suggest a significant price re-rating is imminent.' },
  { id: '2', title: 'Oil Futures Headwinds — Demand Destruction Risk Elevated', analyst: 'Marcus Webb', firm: 'ChainAlpha', sentiment: 'bearish', assets: ['OILT'], timeAgo: '5h ago', summary: 'Macroeconomic slowdown signals point to reduced energy demand over the next quarter.' },
  { id: '3', title: 'Treasury Bonds Stable Amid Rate Uncertainty', analyst: 'Priya Nair', firm: 'DeFi Research', sentiment: 'neutral', assets: ['TBND'], timeAgo: '1d ago', summary: 'Bond token prices are likely to remain range-bound until the next Fed decision.' },
];

const sentimentConfig: Record<Sentiment, { icon: React.ReactNode; badge: 'success' | 'danger' | 'default'; label: string }> = {
  bullish: { icon: <TrendingUp className="w-4 h-4 text-emerald-400" />, badge: 'success', label: 'Bullish' },
  bearish: { icon: <TrendingDown className="w-4 h-4 text-red-400" />,   badge: 'danger',  label: 'Bearish' },
  neutral: { icon: <Minus className="w-4 h-4 text-charcoal-400" />,     badge: 'default', label: 'Neutral' },
};

export const MarketAnalysis: React.FC = () => (
  <div className="space-y-3 px-4">
    {ANALYSES.map(a => {
      const cfg = sentimentConfig[a.sentiment];
      return (
        <div key={a.id} className="p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 hover:border-midnight-600 transition-colors cursor-pointer active:scale-[0.99]">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5">
              {cfg.icon}
              <Badge variant={cfg.badge} size="sm">{cfg.label}</Badge>
            </div>
            <span className="text-[10px] text-charcoal-600 flex-shrink-0">{a.timeAgo}</span>
          </div>
          <p className="text-sm font-semibold text-charcoal-100 leading-snug mb-1">{a.title}</p>
          <p className="text-xs text-charcoal-500 leading-relaxed mb-3">{a.summary}</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-charcoal-300">{a.analyst}</p>
              <p className="text-[10px] text-charcoal-600">{a.firm}</p>
            </div>
            <div className="flex gap-1">
              {a.assets.map(asset => <Badge key={asset} variant="sage" size="sm">{asset}</Badge>)}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);
export default MarketAnalysis;
