import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

export interface AuthRequest extends Request {
  userId?:      string;
  userAddress?: string;
}

// Simple token store (replace with DB sessions in production)
const tokenStore = new Map<string, { userId: string; userAddress: string; expiresAt: number }>();

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'No token provided' });

  const session = tokenStore.get(token);
  if (!session || session.expiresAt < Date.now()) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.userId      = session.userId;
  req.userAddress = session.userAddress;
  next();
}

export function requireKyc(_level: number) {
  return (_req: AuthRequest, _res: Response, next: NextFunction) => {
    // Phase 8: check KYC level from DB
    next();
  };
}

export function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function storeToken(token: string, userId: string, userAddress: string) {
  tokenStore.set(token, {
    userId,
    userAddress,
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
  });
}

export function revokeToken(token: string) {
  tokenStore.delete(token);
}

export { tokenStore };
