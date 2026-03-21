/**
 * Mock promo/listing data.
 * Phase 8: replace with real API from backend.
 */
export interface PromoListing {
  id:          string;
  title:       string;
  subtitle:    string;
  description: string;
  apr:         number;
  tvl:         number;
  minInvest:   number;
  maxInvest:   number;
  category:    string;
  custodian:   string;
  chainVerified: boolean;
  tag:         string;
  tagColor:    string;
  highlights:  string[];
  risks:       string[];
  documents:   { label: string; url: string }[];
  assetSymbol: string;
  assetColor:  string;
}

export const MOCK_PROMOS: PromoListing[] = [
  {
    id: 'dubai-marina-tower',
    title: 'Dubai Marina Tower',
    subtitle: 'Prime Dubai real estate, fully tokenized',
    description: 'A landmark residential tower in Dubai Marina, one of the most sought-after locations in the UAE. Token holders receive proportional rental income distributed monthly. Asset is freehold, registered with Dubai Land Department.',
    apr: 8.4, tvl: 24_500_000, minInvest: 100, maxInvest: 1_000_000,
    category: 'Real Estate',
    custodian: 'Dubai Land Department',
    chainVerified: true,
    tag: 'Hot', tagColor: 'var(--profit)',
    highlights: [
      'Monthly rental yield distributed in USDT',
      'Freehold title deed on-chain',
      'Managed by licensed UAE property manager',
      'Exit liquidity via Linaz secondary market',
    ],
    risks: [
      'Real estate prices may fluctuate',
      'Rental yield depends on occupancy rate',
      'Minimum 6-month lock period',
    ],
    documents: [
      { label:'Title Deed',      url:'#' },
      { label:'Audit Report',    url:'#' },
      { label:'Legal Structure', url:'#' },
    ],
    assetSymbol: 'DX', assetColor: '#34d399',
  },
  {
    id: 'us-tbill-token',
    title: 'US T-Bill Token',
    subtitle: 'Short-term US government debt, tokenized',
    description: 'Backed 1:1 by US Treasury Bills held in a licensed custodian account. Yield accrues daily and is distributed monthly. The safest yield-bearing asset in DeFi.',
    apr: 5.2, tvl: 92_000_000, minInvest: 50, maxInvest: 10_000_000,
    category: 'Bonds',
    custodian: 'BNY Mellon via licensed custodian',
    chainVerified: true,
    tag: 'New', tagColor: '#a78bfa',
    highlights: [
      'Backed by US Treasury Bills',
      'Daily yield accrual',
      'Redeemable within 24 hours',
      'Fully regulated, SEC-compliant',
    ],
    risks: [
      'Subject to US interest rate changes',
      'USD currency risk for non-US investors',
    ],
    documents: [
      { label:'Prospectus',    url:'#' },
      { label:'Audit Report',  url:'#' },
    ],
    assetSymbol: 'TB', assetColor: '#a78bfa',
  },
  {
    id: 'physical-gold-xau',
    title: 'Physical Gold Token',
    subtitle: '1:1 backed by allocated gold in Zurich',
    description: 'Each token represents one troy ounce of LBMA-certified gold stored in Zurich Free Ports. Fully audited quarterly. Redeemable for physical delivery in 50oz+ lots.',
    apr: 0, tvl: 180_000_000, minInvest: 10, maxInvest: 5_000_000,
    category: 'Commodity',
    custodian: 'Zurich Free Ports',
    chainVerified: true,
    tag: 'Verified', tagColor: '#fbbf24',
    highlights: [
      'LBMA-certified gold bars',
      'Quarterly third-party audits',
      'Physical delivery available (50oz+)',
      'Zero management fees',
    ],
    risks: [
      'Gold price volatility',
      'Storage and insurance costs included in spread',
    ],
    documents: [
      { label:'Audit Certificate', url:'#' },
      { label:'Storage Agreement', url:'#' },
    ],
    assetSymbol: 'XAU', assetColor: '#fbbf24',
  },
];
