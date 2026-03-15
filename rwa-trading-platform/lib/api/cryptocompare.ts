/**
 * CryptoCompare adapter — RWA-filtered news.
 * Server-side only.
 */
import { apiFetch } from './fetch';
import { API_CONFIG } from './config';
import type { NewsPost, NewsSource, RwaCategory } from '@/types/discover';

const cfg  = API_CONFIG.cryptocompare;

interface CCArticle {
  id: string;
  source_info: { name: string };
  title: string;
  body: string;
  url: string;
  published_on: number;
  categories: string;
  tags: string;
}

function mapSource(name: string): NewsSource {
  const map: Record<string, NewsSource> = {
    'CoinDesk':'CoinDesk','The Block':'The Block',
    'Decrypt':'Decrypt','Bloomberg':'Bloomberg','Reuters':'Reuters',
  };
  return map[name] ?? 'CoinDesk';
}

function inferCategory(a: CCArticle): RwaCategory {
  const t = `${a.title} ${a.categories} ${a.tags}`.toLowerCase();
  if (t.includes('real estate') || t.includes('property')) return 'real_estate';
  if (t.includes('gold') || t.includes('silver') || t.includes('commodity')) return 'commodity';
  if (t.includes('treasury') || t.includes('bond')) return 'bond';
  if (t.includes('stock') || t.includes('equity')) return 'equity';
  if (t.includes('bitcoin') || t.includes('ethereum')) return 'crypto';
  return 'other';
}

export async function getRwaNews(limit = 20): Promise<NewsPost[]> {
  const headers: Record<string, string> = cfg.key ? { 'authorization': `Apikey ${cfg.key}` } : {};
  const res = await apiFetch<{ Data: CCArticle[] }>(
    `${cfg.newsUrl}/?lang=EN&categories=RealEstate,Commodities,Gold,ETF,Bonds&excludeCategories=Sponsored&limit=${limit}`,
    { headers, source: 'CryptoCompare', timeout: cfg.timeout },
  );
  return res.Data.map(a => ({
    id: a.id, source: mapSource(a.source_info.name),
    headline: a.title, summary: a.body.slice(0, 200),
    category: inferCategory(a), url: a.url,
    timestamp: a.published_on * 1000, isBreaking: false,
  }));
}
