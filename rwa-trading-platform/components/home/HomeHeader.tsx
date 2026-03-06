'use client';
import { Menu, Bell, Headphones, ScanLine } from 'lucide-react';

export default function HomeHeader() {
  return (
    <header className="sticky top-0 z-40 h-16 bg-midnight-800/95 backdrop-blur-xl border-b border-sage-500/20 px-4">
      <div className="flex items-center justify-between h-full">
        {/* Left - Menu */}
        <button
          className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400 hover:bg-sage-500/10 active:scale-95 transition-all"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        {/* Center - Tab Switcher */}
        <div className="flex gap-2 bg-midnight-700/40 rounded-lg p-1">
          <button className="px-4 py-2 rounded-md text-sm font-medium bg-sage-800/40 text-sage-300 transition-all">
            Exchange
          </button>
          <button className="px-4 py-2 rounded-md text-sm font-medium text-midnight-400 hover:text-sage-400 transition-all">
            Wallet
          </button>
        </div>

        {/* Right - Icons */}
        <div className="flex gap-3">
          <button
            className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400 hover:bg-sage-500/10 active:scale-95 transition-all relative"
            aria-label="Support"
          >
            <Headphones size={20} />
          </button>
          <button
            className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400 hover:bg-sage-500/10 active:scale-95 transition-all relative"
            aria-label="Scan"
          >
            <ScanLine size={20} />
          </button>
          <button
            className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400 hover:bg-sage-500/10 active:scale-95 transition-all relative"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-midnight-900" />
          </button>
        </div>
      </div>
    </header>
  );
}
