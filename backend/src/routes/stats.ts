const { Router } = require('express');
const { prisma } = require('../server');

const router = Router();

router.get('/', async (req, res) => {
  try {
    const [totalAssets, totalTrades, totalUsers, totalVolume] = await Promise.all([
      prisma.asset.count(),
      prisma.trade.count(),
      prisma.user.count(),
      prisma.trade.aggregate({ _sum: { amountIn: true } })
    ]);
    res.json({ totalAssets, totalTrades, totalUsers, totalVolume: totalVolume._sum.amountIn || 0 });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
