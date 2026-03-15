/**
 * Mock price chart data generator.
 * Generates realistic-looking OHLC + line data for any asset.
 * In Phase 8 this is replaced by a real price feed API.
 */

export type Timeframe = '1H'|'1D'|'1W'|'1M';

export interface PricePoint {
  t:     number;   // unix ms
  price: number;
}

const POINTS: Record<Timeframe, number> = {
  '1H': 60,
  '1D': 96,
  '1W': 84,
  '1M': 90,
};

export function generateChartData(
  currentPrice: number,
  changePct:    number,
  timeframe:    Timeframe,
): PricePoint[] {
  const n       = POINTS[timeframe];
  const nowMs   = Date.now();
  const rangeMs: Record<Timeframe, number> = {
    '1H': 60 * 60 * 1000,
    '1D': 24 * 60 * 60 * 1000,
    '1W': 7  * 24 * 60 * 60 * 1000,
    '1M': 30 * 24 * 60 * 60 * 1000,
  };

  const stepMs    = rangeMs[timeframe] / n;
  const startPrice = currentPrice / (1 + changePct / 100);
  const volatility = Math.abs(changePct) / 100 * 0.4 + 0.008;

  const points: PricePoint[] = [];
  let price = startPrice;

  for (let i = 0; i <= n; i++) {
    const t = nowMs - rangeMs[timeframe] + i * stepMs;
    const drift    = (currentPrice - price) / (n - i + 1) * 0.3;
    const noise    = (Math.random() - 0.48) * price * volatility;
    price = Math.max(price * 0.5, price + drift + noise);
    if (i === n) price = currentPrice;
    points.push({ t, price });
  }

  return points;
}
