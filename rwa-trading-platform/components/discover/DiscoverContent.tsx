'use client';
import React, { useState } from 'react';
import { SearchBar } from '@/components/markets/SearchBar';
import { NewsArticles } from './NewsArticles';
import { MarketAnalysis } from './MarketAnalysis';
import { EducationContent } from './EducationContent';
import { Announcements } from './Announcements';

type DiscoverTab = 'news' | 'analysis' | 'education' | 'announcements';

const tabs: { id: DiscoverTab; label: string }[] = [
  { id: 'news',          label: 'News' },
  { id: 'analysis',      label: 'Analysis' },
  { id: 'education',     label: 'Learn' },
  { id: 'announcements', label: 'Updates' },
];

export const DiscoverContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DiscoverTab>('news');
  const [query, setQuery] = useState('');

  return (
    <div>
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-charcoal-50 mb-3">Discover</h1>
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search news, analysis…" />

      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pb-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={[
              'px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium transition-all flex-shrink-0',
              activeTab === tab.id
                ? 'bg-sage-500/20 text-sage-300 border border-sage-500/40'
                : 'text-charcoal-500 hover:text-charcoal-300 border border-transparent',
            ].join(' ')}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'news'          && <NewsArticles />}
      {activeTab === 'analysis'      && <MarketAnalysis />}
      {activeTab === 'education'     && <EducationContent />}
      {activeTab === 'announcements' && <Announcements />}
    </div>
  );
};
export default DiscoverContent;
