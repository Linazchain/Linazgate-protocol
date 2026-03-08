'use client';
import tokens from '@/design-system/tailwind-tokens';
import React, { useState } from 'react';
import {
  Menu, Headphones, ScanLine, Bell,
  ArrowLeftRight, Wallet,
} from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface HeaderProps {
  onMenuOpen: () => void;
  onSupportOpen: () => void;
  onScanOpen: () => void;
  onNotificationsOpen: () => void;
  unreadCount?: number;
  activeTab?: 'exchange' | 'wallet';
  onTabChange?: (tab: 'exchange' | 'wallet') => void;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuOpen,
  onSupportOpen,
  onScanOpen,
  onNotificationsOpen,
  unreadCount = 0,
  activeTab = 'exchange',
  onTabChange,
}) => {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 border-b border-midnight-700/60"
      style={{
        height: '64px',
        background: tokens.ui.surfaces.header,
        backdropFilter: 'blur(20px)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      {/* ── Left: Hamburger ── */}
      <button
        onClick={onMenuOpen}
        className="w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── Center: Exchange / Wallet tab switcher ── */}
      <div className="flex items-center gap-1 bg-midnight-800/80 rounded-full p-1 border border-midnight-700">
        <TabPill
          active={activeTab === 'exchange'}
          onClick={() => onTabChange?.('exchange')}
          icon={<ArrowLeftRight className="w-3.5 h-3.5" />}
          label="Exchange"
        />
        <TabPill
          active={activeTab === 'wallet'}
          onClick={() => onTabChange?.('wallet')}
          icon={<Wallet className="w-3.5 h-3.5" />}
          label="Wallet"
        />
      </div>

      {/* ── Right: action buttons ── */}
      <div className="flex items-center gap-1">
        <IconButton onClick={onSupportOpen} label="Support">
          <Headphones className="w-4.5 h-4.5" />
        </IconButton>

        <IconButton onClick={onScanOpen} label="Scan QR">
          <ScanLine className="w-4.5 h-4.5" />
        </IconButton>

        {/* Notifications with badge */}
        <button
          onClick={onNotificationsOpen}
          className="relative w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
          aria-label="Notifications"
        >
          <Bell className="w-4.5 h-4.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-charcoal-900" />
          )}
        </button>
      </div>
    </header>
  );
};

/* ── Sub-components ── */
const TabPill: React.FC<{
  active: boolean; onClick: () => void;
  icon: React.ReactNode; label: string;
}> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={[
      'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
      active
        ? 'bg-sage-500/20 text-sage-400 border border-sage-500/40 shadow-glow-sage'
        : 'text-charcoal-500 hover:text-charcoal-300',
    ].join(' ')}
  >
    {icon}
    {label}
  </button>
);

const IconButton: React.FC<{ onClick: () => void; label: string; children: React.ReactNode }> = ({
  onClick, label, children,
}) => (
  <button
    onClick={onClick}
    aria-label={label}
    className="w-10 h-10 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-800 transition-all duration-200 active:scale-95"
  >
    {children}
  </button>
);

export default Header;
