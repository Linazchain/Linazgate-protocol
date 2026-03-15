'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconHome, IconChartBar, IconArrowsExchange,
  IconCompass, IconWallet,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { TabId } from '@/types';

interface NavTab {
  id:    TabId;
  label: string;
  path:  string;
  icon:  React.ComponentType<{ size?: number | string; stroke?: number | string }>;
  isCta?: boolean;
}

const TABS: NavTab[] = [
  { id: 'home',     label: 'Home',     path: '/home',     icon: IconHome             },
  { id: 'markets',  label: 'Markets',  path: '/markets',  icon: IconChartBar         },
  { id: 'trade',    label: 'Trade',    path: '/trade',    icon: IconArrowsExchange, isCta: true },
  { id: 'discover', label: 'Discover', path: '/discover', icon: IconCompass          },
  { id: 'wallet',   label: 'Wallet',   path: '/wallet',   icon: IconWallet           },
];

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-sticky glass-nav"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around px-2 h-16">
        {TABS.map(tab => {
          const active  = pathname.startsWith(tab.path);
          const TabIcon = tab.icon;

          if (tab.isCta) {
            return (
              <Link key={tab.id} href={tab.path}
                aria-label={tab.label}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center gap-1 -mt-4"
              >
                <span
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all active:scale-95"
                  style={{
                    background:           active ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.08)',
                    border:               '1px solid rgba(255,255,255,0.15)',
                    backdropFilter:       'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color:                active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <TabIcon size={22} stroke={active ? 2 : 1.75} />
                </span>
                <Text variant="micro" color={active ? 'primary' : 'tertiary'}>{tab.label}</Text>
              </Link>
            );
          }

          return (
            <Link key={tab.id} href={tab.path}
              aria-label={tab.label}
              aria-current={active ? 'page' : undefined}
              className="flex flex-col items-center gap-1 w-14 h-14 justify-center rounded-xl transition-all"
              style={{ color: active ? 'var(--text-primary)' : 'var(--text-muted)' }}
            >
              <TabIcon size={22} stroke={active ? 2 : 1.5} />
              <Text variant="micro" color={active ? 'primary' : 'tertiary'}>{tab.label}</Text>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
export default BottomNav;
