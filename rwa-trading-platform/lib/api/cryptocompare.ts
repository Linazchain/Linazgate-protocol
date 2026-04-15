import { apiFetch } from './fetch';
import { API_CONFIG } from './config';
import type { NewsPost, NewsSource, RwaCategory } from '@/types/discover';

const cfg = API_CONFIG.cryptocompare;

interface CCArticle {
  id: string;
  source_info?: { name: string };
  source?: string;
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
  const t = `${a.title} ${a.categories ?? ''} ${a.tags ?? ''}`.toLowerCase();
  if (t.includes('real estate') || t.includes('property')) return 'real_estate';
  if (t.includes('gold') || t.includes('silver') || t.includes('commodity')) return 'commodity';
  if (t.includes('treasury') || t.includes('bond')) return 'bond';
  if (t.includes('stock') || t.includes('equity')) return 'equity';
  if (t.includes('bitcoin') || t.includes('ethereum')) return 'crypto';
  return 'other';
}

export async function getRwaNews(limit = 20): Promise<NewsPost[]> {
  const headers: Record<string, string> = cfg.key
    ? { 'authorization': `Apikey ${cfg.key}` }
    : {};

  try {
    const res = await apiFetch<unknown>(
      `${cfg.newsUrl}/?lang=EN&categories=RealEstate,Commodities,Gold,ETF,Bonds&excludeCategories=Sponsored&limit=${limit}`,
      { headers, source: 'CryptoCompare', timeout: cfg.timeout },
    );

    // Handle multiple response shapes
    let articles: CCArticle[] = [];
    if (Array.isArray(res)) {
      articles = res as CCArticle[];
    } else if (res && typeof res === 'object') {
      const r = res as Record<string, unknown>;
      if (Array.isArray(r.Data))    articles = r.Data as CCArticle[];
      else if (Array.isArray(r.data)) articles = r.data as CCArticle[];
      else if (Array.isArray(r.articles)) articles = r.articles as CCArticle[];
    }

    if (!articles.length) throw new Error('No articles in response');

    return articles.map(a => ({
      id:        String(a.id),
      source:    mapSource(a.source_info?.name ?? a.source ?? ''),
      headline:  a.title,
      summary:   (a.body ?? '').slice(0, 200),
      category:  inferCategory(a),
      url:       a.url,
      timestamp: (a.published_on ?? 0) * 1000,
      isBreaking: false,
    }));
  } catch (err) {
    throw err;
  }
}
