'use client';
import tokens from '@/design-system/tailwind-tokens';
import React from 'react';
import {
  X, User, FileText, Shield, CheckCircle,
  Users, HelpCircle, Settings, Info, LogOut,
  ChevronRight,
} from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface MenuItemDef {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  badgeVariant?: 'success' | 'warning' | 'danger' | 'info' | 'sage';
  destructive?: boolean;
}

const menuItems: MenuItemDef[] = [
  { id: 'orders',       label: 'Orders',       icon: <FileText className="w-5 h-5" /> },
  { id: 'security',     label: 'Security',      icon: <Shield className="w-5 h-5" /> },
  { id: 'verification', label: 'Verification',  icon: <CheckCircle className="w-5 h-5" />, badge: 'KYC', badgeVariant: 'warning' },
  { id: 'referrals',    label: 'Referrals',     icon: <Users className="w-5 h-5" />, badge: 3, badgeVariant: 'sage' },
  { id: 'help',         label: 'Help & Support', icon: <HelpCircle className="w-5 h-5" /> },
  { id: 'settings',     label: 'Settings',      icon: <Settings className="w-5 h-5" /> },
  { id: 'about',        label: 'About',         icon: <Info className="w-5 h-5" /> },
];

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  user?: { name: string; id: string; avatar?: string; kycLevel?: number };
}

export const SideMenu: React.FC<SideMenuProps> = ({ open, onClose, onNavigate, user }) => {
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-charcoal-900/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className="fixed top-0 left-0 bottom-0 z-50 w-72 flex flex-col animate-slide-up"
        style={{
          background: tokens.ui.surfaces.drawer,
          backdropFilter: 'blur(24px)',
          borderRight: `1px solid ${tokens.ui.borders.glassSubtle}`,
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Close button */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="text-xs text-charcoal-500 font-medium tracking-widest uppercase">Menu</span>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-charcoal-400 hover:text-charcoal-100 hover:bg-midnight-700 transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile section */}
        <button
          onClick={() => { onNavigate('profile'); onClose(); }}
          className="flex items-center gap-3 mx-3 px-3 py-3.5 rounded-2xl hover:bg-midnight-800 transition-all duration-200 active:scale-[0.98] group"
        >
          {/* Avatar */}
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sage-600 to-midnight-700 flex items-center justify-center flex-shrink-0 ring-2 ring-sage-500/30">
            {user?.avatar
              ? <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt="" />
              : <User className="w-5 h-5 text-sage-300" />
            }
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-charcoal-100 leading-tight">
              {user?.name || 'Guest User'}
            </p>
            <p className="text-xs text-charcoal-500 mt-0.5">
              {user?.id ? `ID: ${user.id}` : 'Connect wallet to continue'}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-charcoal-600 group-hover:text-charcoal-400 transition-colors" />
        </button>

        {/* Divider */}
        <div className="mx-5 my-2 border-t border-midnight-700/60" />

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {menuItems.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              onClick={() => { onNavigate(item.id); onClose(); }}
            />
          ))}
        </nav>

        {/* Divider */}
        <div className="mx-5 my-2 border-t border-midnight-700/60" />

        {/* Logout */}
        <div className="px-3 pb-4">
          <button
            onClick={() => onNavigate('logout')}
            className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-200 active:scale-95"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>

        {/* Version */}
        <p className="text-center text-[10px] text-charcoal-700 pb-2">RWA Trading v1.0.0</p>
      </aside>
    </>
  );
};

const MenuItem: React.FC<{ item: MenuItemDef; onClick: () => void }> = ({ item, onClick }) => (
  <button
    onClick={onClick}
    className={[
      'flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all duration-200 active:scale-[0.98] group',
      item.destructive
        ? 'text-red-400 hover:bg-red-500/10'
        : 'text-charcoal-300 hover:text-charcoal-100 hover:bg-midnight-800',
    ].join(' ')}
  >
    <span className={item.destructive ? 'text-red-400' : 'text-charcoal-500 group-hover:text-charcoal-300 transition-colors'}>
      {item.icon}
    </span>
    <span className="flex-1 text-sm font-medium text-left">{item.label}</span>
    {item.badge !== undefined && (
      <Badge variant={item.badgeVariant || 'default'} size="sm">{item.badge}</Badge>
    )}
    <ChevronRight className="w-3.5 h-3.5 text-charcoal-700 group-hover:text-charcoal-500 transition-colors flex-shrink-0" />
  </button>
);

export default SideMenu;
