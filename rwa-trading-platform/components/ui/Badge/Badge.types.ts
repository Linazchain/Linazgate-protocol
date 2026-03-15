export type BadgeVariant = 'profit' | 'loss' | 'warning' | 'info' | 'brand' | 'neutral' | 'violet';
export type BadgeSize    = 'sm' | 'md';

export interface BadgeProps {
  label:     string;
  variant?:  BadgeVariant;
  size?:     BadgeSize;
  dot?:      boolean;
  className?: string;
}
