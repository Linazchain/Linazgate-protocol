const { Router } = require('express');
const { prisma } = require('../server');
const { syncAssetFromChain } = require('../services/blockchain');

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { category, permissioned } = req.query;
    const assets = await prisma.asset.findMany({
      where: {
        ...(category && { category }),
        ...(permissioned !== undefined && { permissioned: permissioned === 'true' })
      },
      orderBy: { volume24h: 'desc' }
    });
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch assets' });
  }
});

router.get('/:address', async (req, res) => {
  try {
    const asset = await prisma.asset.findUnique({
      where: { tokenAddress: req.params.address },
      include: { priceHistory: { orderBy: { timestamp: 'desc' }, take: 100 } }
    });
    if (!asset) return res.status(404).json({ error: 'Asset not found' });
    res.json(asset);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch asset' });
  }
});

router.post('/sync/:address', async (req, res) => {
  try {
    const asset = await syncAssetFromChain(req.params.address);
    res.json(asset);
  } catch (error) {
    res.status(500).json({ error: 'Failed to sync asset' });
  }
});

module.exports = router;
