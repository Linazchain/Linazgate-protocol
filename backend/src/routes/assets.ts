import { Router }            from 'express';
import { prisma }            from '../server';
import { syncAssetFromChain } from '../services/blockchain';

const router = Router();

router.get('/', async (req: any, res: any) => {
  try {
    const { category, permissioned, limit = '50' } = req.query;
    const assets = await (prisma as any).asset.findMany({
      where: {
        ...(category     && { category }),
        ...(permissioned !== undefined && { permissioned: permissioned === 'true' }),
      },
      orderBy: { volume24h: 'desc' },
      take:    Math.min(parseInt(limit as string), 100),
    });
    res.json(assets);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch assets' });
  }
});

router.get('/:address', async (req: any, res: any) => {
  try {
    if (!/^0x[a-fA-F0-9]{40}$/.test(req.params.address)) {
      return res.status(400).json({ error: 'Invalid address format' });
    }
    const asset = await (prisma as any).asset.findUnique({
      where:   { tokenAddress: req.params.address },
      include: { priceHistory: { orderBy: { timestamp: 'desc' }, take: 100 } },
    });
    if (!asset) return res.status(404).json({ error: 'Asset not found' });
    res.json(asset);
  } catch {
    res.status(500).json({ error: 'Failed to fetch asset' });
  }
});

router.post('/sync/:address', async (req: any, res: any) => {
  try {
    if (!/^0x[a-fA-F0-9]{40}$/.test(req.params.address)) {
      return res.status(400).json({ error: 'Invalid address format' });
    }
    const asset = await syncAssetFromChain(req.params.address);
    res.json(asset);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to sync asset', message: err.message });
  }
});

export default router;
