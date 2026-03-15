'use client';
/**
 * PriceLabel — Formats and displays an asset price
 *
 * Handles the full range from micro-cap tokens ($0.0000012)
 * to blue-chip assets ($67,842.50) with appropriate precision.
 *
 * Principle 7: Precision in numbers builds trust.
 * Principle 6: Format computed once at render, not on every keystroke.
 */
import React from 'react';
import { Text } from '@/components/primitives';
import type { TextVariant } from '@/components/primitives';

export interface PriceLabelProps {
  price:     number;
  currency?: string;
  variant?:  TextVariant;
  color?:    'primary' | 'secondary';
  className?: string;
}

export function formatPrice(price: number, currency = ''): string {
  let formatted: string;
  if      (price >= 10_000) formatted = price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  else if (price >= 1_000)  formatted = price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  else if (price >= 1)      formatted = price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  else if (price >= 0.01)   formatted = price.toFixed(4);
  else if (price >= 0.0001) formatted = price.toFixed(6);
  else                      formatted = price.toExponential(4);
  return currency ? `${currency}${formatted}` : formatted;
}

export const PriceLabel: React.FC<PriceLabelProps> = ({
  price, currency = '', variant = 'smallSemi', color = 'primary', className = '',
}) => (
  <Text variant={variant} color={color} numeric className={className}>
    {formatPrice(price, currency)}
  </Text>
);

export default PriceLabel;
