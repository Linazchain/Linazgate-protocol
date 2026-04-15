import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

export function validate(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        error:   'Validation failed',
        details: result.error.issues.map(i => ({ field: i.path.join('.'), message: i.message })),
      });
    }
    req.body = result.data;
    next();
  };
}

export const schemas = {
  syncAsset: z.object({
    tokenAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid address'),
  }),
  createAlert: z.object({
    assetAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/),
    symbol:       z.string().min(1).max(20),
    targetPrice:  z.number().positive(),
    direction:    z.enum(['above', 'below']),
  }),
  verifyWallet: z.object({
    address:   z.string().regex(/^0x[a-fA-F0-9]{40}$/),
    signature: z.string().min(1),
    message:   z.string().min(1),
    nonce:     z.string().min(1),
  }),
};
