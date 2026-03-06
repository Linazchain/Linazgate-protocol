'use client';

import React from 'react';
import { Home, TrendingUp, ArrowRightLeft, Compass, Wallet } from 'lucide-react';

type TabId = 'home' | 'markets' | 'trade' | 'discover' | 'wallet';

interface BottomNavigationProps {
  activeTab?: TabId;
  onTabChange?: (tab: TabId) => void;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({
  activeTab = 'home',
  onTabChange,
}) => {
  const tabs: { id: TabId; icon: React.ElementType; label: string }[] = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'markets', icon: TrendingUp, label: 'Markets' },
    { id: 'trade', icon: ArrowRightLeft, label: 'Trade' },
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
  ];

  return (
    <nav className="bottom-navigation">
      <div className="tab-container">
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              className={`tab-item ${isActive ? 'active' : 'inactive'}`}
              onClick={() => onTabChange?.(id)}
            >
              <Icon className="tab-icon" />
              <span className="tab-label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;
