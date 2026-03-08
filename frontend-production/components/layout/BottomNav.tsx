'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, TrendingUp, ArrowRightLeft, Compass, Wallet } from 'lucide-react';

const tabs = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/markets', icon: TrendingUp, label: 'Markets' },
  { href: '/trade', icon: ArrowRightLeft, label: 'Trade' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/wallet', icon: Wallet, label: 'Wallet' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-midnight-700/95 backdrop-blur-xl border-t border-sage-500/20 z-50 pb-safe">
      <div className="grid grid-cols-5 h-full items-center">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 py-2 relative transition-all ${
                isActive ? 'bg-gradient-to-b from-sage-500/10 to-transparent' : ''
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-gradient-to-r from-sage-500 to-azure-500 rounded-b" />
              )}
              <Icon className={`w-6 h-6 ${isActive ? 'text-sage-400' : 'text-midnight-400'}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-sage-400' : 'text-midnight-400'}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
