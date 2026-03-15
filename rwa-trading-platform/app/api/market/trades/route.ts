import { NextRequest, NextResponse } from 'next/server';
import { getRecentTrades } from '@/lib/api/binance';
import { API_CONFIG } from '@/lib/api/config';

export const revalidate = 0;

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase() ?? 'BTC';
  const limit  = parseInt(req.nextUrl.searchParams.get('limit') ?? '20');
  const pair   = API_CONFIG.binance.pairMap[symbol];
  if (!pair) return NextResponse.json({ error: `No pair for ${symbol}` }, { status: 404 });
  try {
    const data = await getRecentTrades(pair, limit);
    return NextResponse.json({ data, source: 'binance' });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 502 });
  }
}
