import { NextRequest, NextResponse } from 'next/server';
import { getMarketPrices, mapToAsset } from '@/lib/api/coingecko';
import { API_CONFIG } from '@/lib/api/config';
import { MOCK_ASSETS } from '@/lib/mock-data/assets';

export const revalidate = 30;

export async function GET(req: NextRequest) {
  const symbols = req.nextUrl.searchParams.get('symbols')?.split(',') ?? [];
  try {
    const idMap = API_CONFIG.coingecko.idMap;
    const cgIds = symbols.map(s => idMap[s.toUpperCase()]).filter((id): id is string => !!id);
    if (!cgIds.length) return NextResponse.json({ data: [], source: 'mock' });
    const cgData  = await getMarketPrices(cgIds);
    const updated = cgData.map(cg => {
      const existing = MOCK_ASSETS.find(a => a.symbol === cg.symbol.toUpperCase());
      return existing ? mapToAsset(cg, existing) : null;
    }).filter(Boolean);
    return NextResponse.json({ data: updated, source: 'coingecko' });
  } catch (err) {
    const fallback = MOCK_ASSETS.filter(a => symbols.includes(a.symbol));
    return NextResponse.json({ data: fallback, source: 'mock', error: (err as Error).message });
  }
}
