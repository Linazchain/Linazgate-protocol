/**
 * Auth configuration.
 * All keys from environment — never hardcoded.
 *
 * Phase 8: set these in .env.local
 */
export const AUTH_CONFIG = {
  privy: {
    appId:    process.env.NEXT_PUBLIC_PRIVY_APP_ID  ?? 'clplaceholder',
    clientId: process.env.NEXT_PUBLIC_PRIVY_CLIENT_ID ?? '',
  },
  walletConnect: {
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? 'placeholder',
    metadata: {
      name:        'Linaz',
      description: 'Trade any real-world asset. Any size. Instant settlement.',
      url:         process.env.NEXT_PUBLIC_APP_URL ?? 'https://linaz.app',
      icons:       ['/icons/icon-192.png'],
    },
  },
  zk: {
    // Phase 8: verifier contract address per chain
    verifierContracts: {
      1:     '0x0000000000000000000000000000000000000000', // Ethereum mainnet
      137:   '0x0000000000000000000000000000000000000000', // Polygon
      42161: '0x0000000000000000000000000000000000000000', // Arbitrum
    } as Record<number, string>,
    // KYC provider that issues zk proofs
    // Phase 8: integrate Polygon ID or custom zk circuit
    providerUrl: process.env.ZK_KYC_PROVIDER_URL ?? '',
  },
} as const;
