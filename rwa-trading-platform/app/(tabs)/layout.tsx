'use client';
import { usePathname } from 'next/navigation';
import { AppShell } from '@/components/layout';

const TITLES: Record<string, string> = {
  '/home':     'Home',
  '/markets':  'Markets',
  '/trade':    'Trade',
  '/discover': 'Discover',
  '/wallet':   'Wallet',
};

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  const path   = usePathname();
  const isHome = path === '/home' || path === '/';
  return (
    <AppShell
      headerVariant={isHome ? 'home' : 'page'}
      headerTitle={isHome ? undefined : TITLES[path]}
    >
      {children}
    </AppShell>
  );
}
