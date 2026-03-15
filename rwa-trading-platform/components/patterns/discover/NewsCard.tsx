'use client';
import React from 'react';
import { IconExternalLink } from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { NewsPost, RwaCategory } from '@/types/discover';

const CATEGORY_STYLE: Record<RwaCategory, { label:string; color:string }> = {
  real_estate: { label:'Real Estate', color:'#34d399' },
  commodity:   { label:'Commodity',   color:'#f59e0b' },
  bond:        { label:'Bond',        color:'#a78bfa' },
  equity:      { label:'Equity',      color:'#60a5fa' },
  crypto:      { label:'Crypto',      color:'#f7931a' },
  other:       { label:'General',     color:'#888888' },
};

const SOURCE_INITIALS: Record<string, string> = {
  'CoinDesk':'CD', 'The Block':'TB', 'Decrypt':'DC',
  'Bloomberg':'BB', 'Reuters':'RT', 'RWA.xyz':'RW', 'Linaz':'LZ',
};

const relTime = (ts: number) => {
  const diff = Date.now() - ts;
  if (diff < 3600000)   return `${Math.floor(diff/60000)}m ago`;
  if (diff < 86400000)  return `${Math.floor(diff/3600000)}h ago`;
  return `${Math.floor(diff/86400000)}d ago`;
};

interface NewsCardProps { post: NewsPost; }

export const NewsCard: React.FC<NewsCardProps> = ({ post: p }) => {
  const cat = CATEGORY_STYLE[p.category];
  return (
    <div
      className="px-4 py-4 flex flex-col gap-3"
      style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Source row */}
      <div className="flex items-center gap-2">
        {/* Source avatar */}
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-secondary)', border:'1px solid rgba(255,255,255,0.10)' }}
        >
          {SOURCE_INITIALS[p.source] ?? p.source.slice(0,2).toUpperCase()}
        </span>
        <div className="flex-1 flex items-center gap-2 min-w-0">
          <Text variant="captionMedium" color="primary">{p.source}</Text>
          <Text variant="micro" color="tertiary">·</Text>
          <Text variant="micro" color="tertiary">{relTime(p.timestamp)}</Text>
          {p.isBreaking && (
            <span className="px-1.5 py-0.5 rounded text-xs font-bold"
              style={{ background:'rgba(248,113,113,0.15)', color:'var(--loss)', fontSize:10 }}>
              BREAKING
            </span>
          )}
        </div>
        <a href={p.url} target="_blank" rel="noopener noreferrer"
          className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-white/08"
          style={{ color:'var(--text-muted)' }}>
          <IconExternalLink size={14} stroke={1.75} />
        </a>
      </div>

      {/* Headline */}
      <Text variant="smallSemi" color="primary">{p.headline}</Text>

      {/* Category tag */}
      <span
        className="self-start px-2.5 py-1 rounded-lg text-xs font-medium"
        style={{ background:`${cat.color}15`, color:cat.color, border:`1px solid ${cat.color}28` }}
      >
        {cat.label}
      </span>
    </div>
  );
};
export default NewsCard;
