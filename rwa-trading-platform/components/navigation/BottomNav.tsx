'use client';
'use client';

import { Home, TrendingUp, ArrowRightLeft, Compass, Wallet } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const tabs = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: TrendingUp, label: 'Markets', href: '/markets' },
  { icon: ArrowRightLeft, label: 'Trade', href: '/trade' },
  { icon: Compass, label: 'Discover', href: '/discover' },
  { icon: Wallet, label: 'Wallet', href: '/wallet' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 h-20 bg-midnight-700/95 backdrop-blur-xl border-t border-sage-500/20 z-50 pb-safe"
      aria-label="Bottom navigation"
    >
      <div className="grid grid-cols-5 h-full items-center">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 relative transition-all ${
                isActive ? 'bg-gradient-to-b from-sage-800/10 to-transparent' : ''
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-0.75 bg-gradient-to-r from-sage-500 to-azure-500 rounded-b-full" />
              )}

              {/* Icon */}
              <tab.icon
                size={24}
                className={`transition-colors ${
                  isActive ? 'text-sage-300' : 'text-midnight-400'
                }`}
              />

              {/* Label */}
              <span
                className={`text-2xs font-medium transition-colors ${
                  isActive ? 'text-sage-300' : 'text-midnight-400'
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
