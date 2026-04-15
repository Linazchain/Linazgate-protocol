import { Router } from 'express';
import { ethers }  from 'ethers';
import crypto      from 'crypto';
import { generateToken, storeToken, revokeToken, AuthRequest } from '../middleware/auth';

const router = Router();

// In-memory nonce store (use Redis in production)
const nonces = new Map<string, { nonce: string; expiresAt: number }>();

// GET /api/auth/nonce?address=0x...
router.get('/nonce', (req: any, res: any) => {
  const { address } = req.query;
  if (!address || !/^0x[a-fA-F0-9]{40}$/.test(address)) {
    return res.status(400).json({ error: 'Invalid address' });
  }
  const nonce = crypto.randomBytes(16).toString('hex');
  nonces.set(address.toLowerCase(), { nonce, expiresAt: Date.now() + 300_000 });
  res.json({
    nonce,
    message: `Welcome to Linaz!\n\nSign to verify wallet ownership.\n\nNonce: ${nonce}\nTimestamp: ${Date.now()}`,
  });
});

// POST /api/auth/verify
router.post('/verify', async (req: any, res: any) => {
  try {
    const { address, signature, message } = req.body;
    if (!address || !signature || !message) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    // Verify signature
    const recovered = ethers.verifyMessage(message, signature);
    if (recovered.toLowerCase() !== address.toLowerCase()) {
      return res.status(401).json({ error: 'Invalid signature' });
    }

    // Verify nonce
    const stored = nonces.get(address.toLowerCase());
    if (!stored || stored.expiresAt < Date.now() || !message.includes(stored.nonce)) {
      return res.status(401).json({ error: 'Invalid or expired nonce' });
    }
    nonces.delete(address.toLowerCase());

    const userId = `usr_${address.toLowerCase().slice(2, 10)}`;
    const token  = generateToken();
    storeToken(token, userId, address.toLowerCase());

    res.json({ token, userId, address: address.toLowerCase(), kycLevel: 0 });
  } catch (err: any) {
    res.status(500).json({ error: 'Auth failed', message: err.message });
  }
});

// POST /api/auth/logout
router.post('/logout', (req: any, res: any) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token) revokeToken(token);
  res.json({ success: true });
});

export default router;
