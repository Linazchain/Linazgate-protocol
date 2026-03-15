/**
 * API configuration — base URLs, keys from env, timeouts.
 * All values read from environment. Never hardcoded.
 */
export const API_CONFIG = {
  coingecko: {
    baseUrl: 'https://api.coingecko.com/api/v3',
    proUrl:  'https://pro-api.coingecko.com/api/v3',
    key:      process.env.COINGECKO_API_KEY ?? '',
    timeout:  8000,
    idMap: {
      BTC:   'bitcoin',
      ETH:   'ethereum',
      XAU:   'tether-gold',
      XAG:   'silver',
      USDT:  'tether',
      BNB:   'binancecoin',
      SOL:   'solana',
      ADA:   'cardano',
      AAPL:  null,
      DXB1:  null,
      LON1:  null,
      TBILL: null,
    } as Record<string, string | null>,
  },
  binance: {
    baseUrl: 'https://api.binance.com/api/v3',
    timeout:  5000,
    pairMap: {
      BTC: 'BTCUSDT',
      ETH: 'ETHUSDT',
      BNB: 'BNBUSDT',
      SOL: 'SOLUSDT',
      ADA: 'ADAUSDT',
    } as Record<string, string>,
  },
  cryptocompare: {
    baseUrl: 'https://min-api.cryptocompare.com/data',
    newsUrl: 'https://min-api.cryptocompare.com/data/v2/news',
    key:      process.env.CRYPTOCOMPARE_API_KEY ?? '',
    timeout:  8000,
  },
} as const;
