'use client';
import React from 'react';
import { Text } from '@/components/primitives';

export interface AssetIconProps {
  symbol:    string;
  color:     string;
  size?:     'sm' | 'md' | 'lg';
}

const SIZE = {
  sm: { outer: 'w-8 h-8',   px: 20, text: 'micro'   as const, radius: '10px' },
  md: { outer: 'w-10 h-10', px: 26, text: 'caption' as const, radius: '12px' },
  lg: { outer: 'w-12 h-12', px: 32, text: 'small'   as const, radius: '14px' },
};

// Maps iconSymbol → crypto-icons filename (all lowercase, no special chars)
const CRYPTO_ICON_MAP: Record<string, string> = {
  BTC: 'btc', ETH: 'eth', USDT: 'usdt', BNB: 'bnb',
  SOL: 'sol', XRP: 'xrp', USDC: 'usdc', ADA: 'ada',
  AVAX: 'avax', DOGE: 'doge', DOT: 'dot', MATIC: 'matic',
  LTC: 'ltc', LINK: 'link', XLM: 'xlm', ATOM: 'atom',
  XMR: 'xmr', ETC: 'etc', XAG: 'xag', XAU: 'xau',
};

export const AssetIcon: React.FC<AssetIconProps> = ({ symbol, color, size = 'md' }) => {
  const s        = SIZE[size];
  const iconSlug = CRYPTO_ICON_MAP[symbol.toUpperCase()];

  if (iconSlug) {
    return (
      <span
        className={['flex-shrink-0 flex items-center justify-center rounded-full overflow-hidden', s.outer].join(' ')}
        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/crypto-icons/${iconSlug}.svg`}
          alt={symbol}
          width={s.px}
          height={s.px}
        />
      </span>
    );
  }

  // Fallback — letter icon for RWA assets
  return (
    <span
      className={['flex-shrink-0 flex items-center justify-center font-bold', s.outer].join(' ')}
      style={{
        background:   `${color}22`,
        border:       `1px solid ${color}33`,
        borderRadius:  s.radius,
        color,
      }}
      aria-hidden
    >
      <Text variant={s.text} color="primary" as="span" className="font-bold">
        {symbol.slice(0, 2).toUpperCase()}
      </Text>
    </span>
  );
};

export default AssetIcon;
