'use client';
import tokens from '@/design-system/tailwind-tokens';
import React from 'react';
import { Home, TrendingUp, ArrowRightLeft, Compass, Wallet } from 'lucide-react';

export type NavTab = 'home' | 'markets' | 'trade' | 'discover' | 'wallet';

interface NavItem {
  id: NavTab;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const navItems: NavItem[] = [
  { id: 'home',     label: 'Home',     icon: <Home className="w-5 h-5" /> },
  { id: 'markets',  label: 'Markets',  icon: <TrendingUp className="w-5 h-5" /> },
  { id: 'trade',    label: 'Trade',    icon: <ArrowRightLeft className="w-5 h-5" /> },
  { id: 'discover', label: 'Discover', icon: <Compass className="w-5 h-5" /> },
  { id: 'wallet',   label: 'Wallet',   icon: <Wallet className="w-5 h-5" /> },
];

interface BottomNavProps {
  active: NavTab;
  onChange: (tab: NavTab) => void;
  badges?: Partial<Record<NavTab, number>>;
}

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange, badges = {} }) => (
  <nav
    className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch border-t border-midnight-700/60"
    style={{
      height: 'calc(80px + env(safe-area-inset-bottom))',
      background: tokens.ui.surfaces.nav,
      backdropFilter: 'blur(20px)',
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}
  >
    {navItems.map(item => {
      const isActive = item.id === active;
      const badgeCount = badges[item.id] ?? 0;

      return (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={[
            'relative flex-1 flex flex-col items-center justify-center gap-1 pt-2',
            'transition-all duration-200 active:scale-95',
          ].join(' ')}
          aria-label={item.label}
          aria-current={isActive ? 'page' : undefined}
        >
          {/* Active indicator bar */}
          <span
            className={[
              'absolute top-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300',
              isActive ? 'w-8 bg-gradient-to-r from-sage-400 to-sage-600 shadow-glow-sage' : 'w-0 bg-transparent',
            ].join(' ')}
          />

          {/* Icon + badge */}
          <span className="relative">
            <span className={isActive ? 'text-sage-400' : 'text-charcoal-500'}>
              {item.icon}
            </span>
            {badgeCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center leading-none">
                {badgeCount > 99 ? '99+' : badgeCount}
              </span>
            )}
          </span>

          {/* Label */}
          <span className={[
            'text-[10px] font-medium tracking-wide transition-colors duration-200',
            isActive ? 'text-sage-400' : 'text-charcoal-600',
          ].join(' ')}>
            {item.label}
          </span>
        </button>
      );
    })}
  </nav>
);

export default BottomNav;
