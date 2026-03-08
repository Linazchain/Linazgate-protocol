const { Router } = require('express');
const { prisma } = require('../server');

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { userAddress, assetAddress, limit = '50' } = req.query;
    const trades = await prisma.trade.findMany({
      where: {
        ...(userAddress && { userAddress }),
        ...(assetAddress && { assetAddress })
      },
      include: { asset: true },
      orderBy: { timestamp: 'desc' },
      take: parseInt(limit)
    });
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trades' });
  }
});

router.get('/:txHash', async (req, res) => {
  try {
    const trade = await prisma.trade.findUnique({
      where: { txHash: req.params.txHash },
      include: { asset: true }
    });
    if (!trade) return res.status(404).json({ error: 'Trade not found' });
    res.json(trade);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trade' });
  }
});

module.exports = router;
