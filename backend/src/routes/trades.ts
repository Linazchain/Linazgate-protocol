import { Router }      from 'express';
import { prisma }      from '../server';
import { requireAuth, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', async (req: any, res: any) => {
  try {
    const { userAddress, assetAddress, limit = '50' } = req.query;
    const trades = await (prisma as any).trade.findMany({
      where: {
        ...(userAddress  && { userAddress:  (userAddress as string).toLowerCase() }),
        ...(assetAddress && { assetAddress }),
      },
      include:  { asset: { select: { name:true, symbol:true } } },
      orderBy:  { timestamp: 'desc' },
      take:     Math.min(parseInt(limit as string), 200),
    });
    res.json(trades);
  } catch {
    res.status(500).json({ error: 'Failed to fetch trades' });
  }
});

router.get('/:txHash', async (req: any, res: any) => {
  try {
    const trade = await (prisma as any).trade.findUnique({
      where:   { txHash: req.params.txHash },
      include: { asset: true },
    });
    if (!trade) return res.status(404).json({ error: 'Trade not found' });
    res.json(trade);
  } catch {
    res.status(500).json({ error: 'Failed to fetch trade' });
  }
});

router.post('/', requireAuth, async (req: AuthRequest, res: any) => {
  try {
    const { txHash, assetAddress, tokenIn, tokenOut, amountIn, amountOut, fee, blockNumber } = req.body;
    if (!txHash || !assetAddress || !amountIn) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const trade = await (prisma as any).trade.create({
      data: {
        txHash,
        userAddress:  req.userAddress ?? 'unknown',
        assetAddress,
        tokenIn:      tokenIn  ?? '',
        tokenOut:     tokenOut ?? '',
        amountIn:     parseFloat(amountIn),
        amountOut:    parseFloat(amountOut ?? 0),
        fee:          parseFloat(fee ?? 0),
        blockNumber:  blockNumber ? parseInt(blockNumber) : null,
        status:       'confirmed',
      },
    });
    res.status(201).json(trade);
  } catch (err: any) {
    if (err.code === 'P2002') return res.status(409).json({ error: 'Trade already recorded' });
    res.status(500).json({ error: 'Failed to record trade' });
  }
});

export default router;
