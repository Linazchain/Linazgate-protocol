import { NextRequest, NextResponse } from 'next/server';
import { getOhlcData } from '@/lib/api/coingecko';
import { API_CONFIG } from '@/lib/api/config';
import { generateChartData } from '@/lib/mock-data/charts';
import { MOCK_ASSETS } from '@/lib/mock-data/assets';

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase() ?? 'BTC';
  const days   = parseInt(req.nextUrl.searchParams.get('days') ?? '7') as 1|7|30|90;
  const cgId   = API_CONFIG.coingecko.idMap[symbol];
  if (!cgId) {
    const asset = MOCK_ASSETS.find(a => a.symbol === symbol);
    if (!asset) return NextResponse.json({ error: 'Asset not found' }, { status: 404 });
    const tfMap: Record<number, '1H'|'1D'|'1W'|'1M'> = { 1:'1D', 7:'1W', 30:'1M', 90:'1M' };
    const data = generateChartData(asset.price.current, asset.price.changePct24h, tfMap[days] ?? '1W');
    return NextResponse.json({ data, source: 'mock' });
  }
  try {
    const ohlc = await getOhlcData(cgId, days);
    const data = ohlc.map(c => ({ t: c[0], price: c[4] }));
    return NextResponse.json({ data, source: 'coingecko' });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 502 });
  }
}
