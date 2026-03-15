'use client';
/**
 * Icon primitive — wraps @tabler/icons-react
 *
 * All icons in the app come through here.
 * Size and color are token-driven — never pass raw values from components.
 */
import React from 'react';
import type { Icon as TablerIcon } from '@tabler/icons-react';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

const SIZE_PX: Record<IconSize, number> = {
  xs: 14, sm: 16, md: 20, lg: 24, xl: 28, '2xl': 32,
};

export interface IconProps {
  icon:       TablerIcon;
  size?:      IconSize;
  color?:     string;
  stroke?:    number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  icon: TabIcon, size = 'md', color, stroke = 1.75, className = '',
}) => (
  <TabIcon
    size={SIZE_PX[size]}
    color={color ?? 'currentColor'}
    stroke={stroke}
    className={className}
    aria-hidden
  />
);

export default Icon;
