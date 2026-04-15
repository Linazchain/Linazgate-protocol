import { Router }      from 'express';
import { prisma }      from '../server';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', requireAuth, async (req: AuthRequest, res: any) => {
  try {
    const alerts = await (prisma as any).priceAlert.findMany({
      where:   { userId: req.userId, isTriggered: false },
      orderBy: { createdAt: 'desc' },
    });
    res.json(alerts);
  } catch { res.status(500).json({ error: 'Failed to fetch alerts' }); }
});

router.post('/', requireAuth, async (req: AuthRequest, res: any) => {
  try {
    const { assetAddress, symbol, targetPrice, direction } = req.body;
    if (!assetAddress || !symbol || !targetPrice || !direction) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const alert = await (prisma as any).priceAlert.create({
      data: { userId: req.userId, assetAddress, symbol, targetPrice: parseFloat(targetPrice), direction },
    });
    res.status(201).json(alert);
  } catch { res.status(500).json({ error: 'Failed to create alert' }); }
});

router.delete('/:id', requireAuth, async (req: AuthRequest, res: any) => {
  try {
    await (prisma as any).priceAlert.deleteMany({ where: { id: req.params.id, userId: req.userId } });
    res.json({ success: true });
  } catch { res.status(500).json({ error: 'Failed to delete alert' }); }
});

export default router;
