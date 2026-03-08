'use client';
import React, { useState } from 'react';
import { Bookmark, Clock } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface NewsArticle {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  category: string;
  bookmarked?: boolean;
}

const MOCK_NEWS: NewsArticle[] = [
  { id: '1', title: 'Real estate tokenization market reaches $5B milestone', source: 'CoinDesk', timeAgo: '2h ago', category: 'RWA', bookmarked: false },
  { id: '2', title: 'Gold-backed tokens see record trading volume amid inflation concerns', source: 'Bloomberg', timeAgo: '4h ago', category: 'Commodities', bookmarked: true },
  { id: '3', title: 'Treasury bond tokens offer institutions new yield opportunities', source: 'Reuters', timeAgo: '6h ago', category: 'Bonds', bookmarked: false },
  { id: '4', title: 'DeFi staking yields outperform traditional finance for Q3', source: 'The Block', timeAgo: '1d ago', category: 'DeFi', bookmarked: false },
];

interface AssetNewsProps {
  symbol?: string;
}

export const AssetNews: React.FC<AssetNewsProps> = ({ symbol }) => {
  const [articles, setArticles] = useState(MOCK_NEWS);

  const toggleBookmark = (id: string) =>
    setArticles(a => a.map(article => article.id === id ? { ...article, bookmarked: !article.bookmarked } : article));

  return (
    <div className="px-4 space-y-3">
      {articles.map((article, i) => (
        <div key={article.id} className={`${i === 0 ? 'p-4' : 'py-3'} rounded-2xl ${i === 0 ? 'bg-midnight-800/80 border border-midnight-700' : 'border-b border-midnight-800'}`}>
          {/* Category + time */}
          <div className="flex items-center justify-between mb-2">
            <Badge variant={i === 0 ? 'sage' : 'default'} size="sm">{article.category}</Badge>
            <div className="flex items-center gap-1 text-xs text-charcoal-600">
              <Clock className="w-3 h-3" />
              {article.timeAgo}
            </div>
          </div>

          {/* Title */}
          <p className={`text-charcoal-200 leading-snug ${i === 0 ? 'text-sm font-semibold' : 'text-xs font-medium'}`}>
            {article.title}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-charcoal-600">{article.source}</span>
            <button
              onClick={() => toggleBookmark(article.id)}
              className="text-charcoal-600 hover:text-charcoal-300 transition-colors"
            >
              <Bookmark className={`w-3.5 h-3.5 ${article.bookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AssetNews;
