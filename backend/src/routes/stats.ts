import { Router } from 'express';
import { prisma } from '../server';

const router = Router();

router.get('/', async (_req: any, res: any) => {
  try {
    const [totalAssets, totalTrades, totalVolume] = await Promise.all([
      (prisma as any).asset.count(),
      (prisma as any).trade.count(),
      (prisma as any).trade.aggregate({ _sum: { amountIn: true } }),
    ]);
    res.json({
      totalAssets,
      totalTrades,
      totalVolumeUsdt: totalVolume._sum.amountIn ?? 0,
      timestamp: new Date().toISOString(),
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

export default router;
