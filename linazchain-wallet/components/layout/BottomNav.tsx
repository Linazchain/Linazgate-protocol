"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BarChart2, Repeat, Globe, Wallet } from 'lucide-react';

const tabs = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Markets', path: '/markets', icon: BarChart2 },
  { name: 'Trade', path: '/trade', icon: Repeat },
  { name: 'Discover', path: '/discover', icon: Globe },
  { name: 'Wallet', path: '/wallet', icon: Wallet },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/90 backdrop-blur-xl border-t border-white/5 flex justify-around items-center pb-4 z-50">
      {tabs.map((tab) => (
        <Link key={tab.name} href={tab.path} className="flex flex-col items-center gap-1">
          <tab.icon size={20} className={pathname === tab.path ? "text-amber-400" : "text-neutral-500"} />
          <span className={`text-[10px] uppercase font-bold tracking-tighter ${pathname === tab.path ? "text-amber-400" : "text-neutral-500"}`}>{tab.name}</span>
        </Link>
      ))}
    </nav>
  );
}
