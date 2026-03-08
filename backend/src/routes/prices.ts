const { Router } = require('express');
const { prisma } = require('../server');

const router = Router();

router.get('/:address', async (req, res) => {
  try {
    const { timeframe = '24h' } = req.query;
    const now = new Date();
    let startTime = new Date();
    
    switch (timeframe) {
      case '1h': startTime.setHours(now.getHours() - 1); break;
      case '24h': startTime.setHours(now.getHours() - 24); break;
      case '7d': startTime.setDate(now.getDate() - 7); break;
      case '30d': startTime.setDate(now.getDate() - 30); break;
    }
    
    const history = await prisma.priceHistory.findMany({
      where: { assetAddress: req.params.address, timestamp: { gte: startTime } },
      orderBy: { timestamp: 'asc' }
    });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch price history' });
  }
});

module.exports = router;
