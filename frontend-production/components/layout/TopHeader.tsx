'use client';

import { Menu, Bell, QrCode } from 'lucide-react';
import { useState } from 'react';

export function TopHeader() {
  const [activeTab, setActiveTab] = useState<'spot' | 'futures'>('spot');

  return (
    <header className="sticky top-0 h-16 bg-midnight-800/95 backdrop-blur-xl border-b border-sage-500/20 px-4 z-40">
      <div className="flex items-center justify-between h-full">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400">
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex gap-1 bg-midnight-700/40 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('spot')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'spot'
                ? 'bg-sage-500/30 text-sage-400'
                : 'text-midnight-400'
            }`}
          >
            Spot
          </button>
          <button
            onClick={() => setActiveTab('futures')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'futures'
                ? 'bg-sage-500/30 text-sage-400'
                : 'text-midnight-400'
            }`}
          >
            Futures
          </button>
        </div>

        <div className="flex gap-3">
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400">
            <QrCode className="w-6 h-6" />
          </button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-sage-400 relative">
            <Bell className="w-6 h-6" />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-midnight-900" />
          </button>
        </div>
      </div>
    </header>
  );
}
