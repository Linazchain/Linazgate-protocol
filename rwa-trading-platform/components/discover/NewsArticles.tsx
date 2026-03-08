'use client';
import React, { useState } from 'react';
import { Bookmark, Clock, Share2 } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface Article {
  id: string; title: string; summary: string; source: string;
  timeAgo: string; category: string; bookmarked: boolean; featured: boolean;
}

const ARTICLES: Article[] = [
  { id: '1', title: 'Real estate tokenization hits $5B milestone as institutional adoption surges', summary: 'Major asset managers are turning to blockchain rails to unlock liquidity in previously illiquid markets.', source: 'CoinDesk', timeAgo: '2h ago', category: 'RWA', bookmarked: false, featured: true },
  { id: '2', title: 'Gold-backed tokens see record volume amid inflation fears', summary: 'On-chain gold trading surpassed traditional ETF flows for the first time this quarter.', source: 'Bloomberg', timeAgo: '4h ago', category: 'Commodities', bookmarked: true, featured: false },
  { id: '3', title: 'Treasury bond tokens offer new yield opportunities for DeFi protocols', summary: 'Integration with lending protocols creates novel fixed-income strategies on-chain.', source: 'The Block', timeAgo: '6h ago', category: 'Bonds', bookmarked: false, featured: false },
  { id: '4', title: 'Carbon credit tokenization enables transparent ESG investing', summary: 'Blockchain verification solves the double-counting problem that has plagued carbon markets.', source: 'Reuters', timeAgo: '1d ago', category: 'ESG', bookmarked: false, featured: false },
];

export const NewsArticles: React.FC = () => {
  const [articles, setArticles] = useState(ARTICLES);
  const toggle = (id: string) => setArticles(a => a.map(x => x.id === id ? { ...x, bookmarked: !x.bookmarked } : x));

  const featured = articles.find(a => a.featured);
  const rest = articles.filter(a => !a.featured);

  return (
    <div className="space-y-3 px-4">
      {/* Featured */}
      {featured && (
        <div className="rounded-2xl bg-midnight-800/80 border border-midnight-700 overflow-hidden">
          <div className="h-36 bg-gradient-to-br from-sage-900/60 to-midnight-900 flex items-end p-4">
            <Badge variant="sage" size="sm">{featured.category}</Badge>
          </div>
          <div className="p-4">
            <p className="text-sm font-bold text-charcoal-100 leading-snug mb-1">{featured.title}</p>
            <p className="text-xs text-charcoal-500 leading-relaxed mb-3">{featured.summary}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-charcoal-600">
                <Clock className="w-3 h-3" />{featured.source} · {featured.timeAgo}
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggle(featured.id)} className="text-charcoal-500 hover:text-charcoal-300 transition-colors">
                  <Bookmark className={`w-4 h-4 ${featured.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
                <button className="text-charcoal-500 hover:text-charcoal-300 transition-colors"><Share2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rest */}
      {rest.map(article => (
        <div key={article.id} className="flex gap-3 py-3 border-b border-midnight-800">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-midnight-700 to-midnight-800 border border-midnight-700 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1">
              <Badge variant="default" size="sm">{article.category}</Badge>
            </div>
            <p className="text-xs font-semibold text-charcoal-200 leading-snug line-clamp-2">{article.title}</p>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[10px] text-charcoal-600">{article.source} · {article.timeAgo}</span>
              <button onClick={() => toggle(article.id)} className="text-charcoal-600 hover:text-charcoal-400 transition-colors">
                <Bookmark className={`w-3.5 h-3.5 ${article.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default NewsArticles;
