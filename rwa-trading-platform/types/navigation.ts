export type TabId = 'home' | 'markets' | 'trade' | 'discover' | 'wallet';

export interface TabConfig {
  id:      TabId;
  label:   string;
  path:    string;
}

export const TABS: TabConfig[] = [
  { id: 'home',     label: 'Home',     path: '/home'     },
  { id: 'markets',  label: 'Markets',  path: '/markets'  },
  { id: 'trade',    label: 'Trade',    path: '/trade'    },
  { id: 'discover', label: 'Discover', path: '/discover' },
  { id: 'wallet',   label: 'Wallet',   path: '/wallet'   },
];
