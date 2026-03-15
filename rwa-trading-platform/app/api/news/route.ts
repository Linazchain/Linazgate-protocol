import { NextRequest, NextResponse } from 'next/server';
import { getRwaNews } from '@/lib/api/cryptocompare';
import { MOCK_NEWS } from '@/lib/mock-data/discover';

export const revalidate = 300;

export async function GET(req: NextRequest) {
  const limit = parseInt(req.nextUrl.searchParams.get('limit') ?? '20');
  try {
    const news = await getRwaNews(limit);
    return NextResponse.json({ data: news, source: 'cryptocompare' });
  } catch (err) {
    return NextResponse.json({ data: MOCK_NEWS.slice(0, limit), source: 'mock', error: (err as Error).message });
  }
}
