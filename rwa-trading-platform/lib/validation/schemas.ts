import { z } from 'zod';

export const tradeAmountSchema = z.object({
  amount: z.string().min(1, 'Amount required')
    .refine(v => !isNaN(parseFloat(v)), 'Must be a number')
    .refine(v => parseFloat(v) > 0, 'Must be greater than 0')
    .refine(v => parseFloat(v) < 1_000_000_000, 'Amount too large'),
  symbol: z.string().min(1).max(20).regex(/^[A-Z0-9]+$/, 'Invalid symbol'),
});

export const limitPriceSchema = z.object({
  price: z.string().min(1, 'Price required')
    .refine(v => !isNaN(parseFloat(v)), 'Must be a number')
    .refine(v => parseFloat(v) > 0, 'Must be greater than 0'),
});

export const emailSchema = z.object({
  email: z.string().min(1, 'Email required').email('Invalid email').max(254)
    .transform(v => v.toLowerCase().trim()),
});

export const phoneSchema = z.object({
  phone: z.string().min(7, 'Too short').max(20).regex(/^[+\d\s()-]+$/, 'Invalid phone'),
});

export const rampAmountSchema = z.object({
  amount:   z.number().min(10, 'Minimum $10').max(10_000_000).finite().positive(),
  currency: z.enum(['USD','EUR','GBP','INR','AED']),
});

export function sanitizeText(input: string): string {
  return input
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#x27;')
    .trim();
}

export function validate<T>(
  schema: z.ZodSchema<T>,
  data:   unknown,
): { success: true; data: T } | { success: false; error: string } {
  const result = schema.safeParse(data);
  if (result.success) return { success: true, data: result.data };
  return { success: false, error: result.error.issues.map(i => i.message).join(', ') };
}
