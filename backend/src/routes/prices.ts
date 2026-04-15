import { Router } from 'express';
import { prisma } from '../server';

const router = Router();

router.get('/:address', async (req: any, res: any) => {
  try {
    const { timeframe = '24h' } = req.query;
    const now       = new Date();
    const startTime = new Date();
    switch (timeframe) {
      case '1h':  startTime.setHours(now.getHours() - 1);   break;
      case '24h': startTime.setHours(now.getHours() - 24);  break;
      case '7d':  startTime.setDate(now.getDate() - 7);     break;
      case '30d': startTime.setDate(now.getDate() - 30);    break;
    }
    const history = await (prisma as any).priceHistory.findMany({
      where:   { assetAddress: req.params.address, timestamp: { gte: startTime } },
      orderBy: { timestamp: 'asc' },
    });
    res.json(history);
  } catch {
    res.status(500).json({ error: 'Failed to fetch price history' });
  }
});

export default router;
