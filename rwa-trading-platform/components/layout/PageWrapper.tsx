'use client';
import tokens from '@/design-system/tailwind-tokens';
import React, { useState } from 'react';
import { Header } from './Header';
import { BottomNav, NavTab } from './BottomNav';
import { SideMenu } from './SideMenu';
import { BottomSheet } from '@/components/shared/BottomSheet';
import {
  MessageCircle, HelpCircle, Mail, Ticket,
  Headphones,
} from 'lucide-react';

interface PageWrapperProps {
  children: React.ReactNode;
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  badges?: Partial<Record<NavTab, number>>;
  unreadNotifications?: number;
  onNotificationsOpen?: () => void;
  onScanOpen?: () => void;
  user?: { name: string; id: string; kycLevel?: number };
}

export const PageWrapper: React.FC<PageWrapperProps> = ({
  children,
  activeTab,
  onTabChange,
  badges,
  unreadNotifications = 0,
  onNotificationsOpen,
  onScanOpen,
  user,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [headerTab, setHeaderTab] = useState<'exchange' | 'wallet'>('exchange');

  const handleNavigate = (id: string) => {
    if (id === 'logout') {
      // Handled by parent
      console.log('logout');
      return;
    }
    // Map side-menu items to nav tabs or custom routes
    const tabMap: Record<string, NavTab> = {
      wallet: 'wallet',
      markets: 'markets',
      discover: 'discover',
    };
    if (tabMap[id]) onTabChange(tabMap[id]);
  };

  return (
    <div className="min-h-screen" style={{ background: tokens.ui.gradients.appBg }}>
      {/* Header */}
      <Header
        onMenuOpen={() => setMenuOpen(true)}
        onSupportOpen={() => setSupportOpen(true)}
        onScanOpen={() => onScanOpen?.()}
        onNotificationsOpen={() => onNotificationsOpen?.()}
        unreadCount={unreadNotifications}
        activeTab={headerTab}
        onTabChange={setHeaderTab}
      />

      {/* Side Menu */}
      <SideMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavigate}
        user={user}
      />

      {/* Support bottom sheet */}
      <BottomSheet
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        title="Help & Support"
      >
        <div className="space-y-1 pb-2">
          {[
            { icon: <MessageCircle className="w-5 h-5 text-azure-400" />, label: 'Live Chat', sub: 'Available 24/7', color: 'hover:bg-azure-500/10' },
            { icon: <HelpCircle className="w-5 h-5 text-sage-400" />,    label: 'FAQ',       sub: 'Browse common questions', color: 'hover:bg-sage-500/10' },
            { icon: <Ticket className="w-5 h-5 text-violet-400" />,      label: 'Submit Ticket', sub: 'We reply within 24h', color: 'hover:bg-violet-500/10' },
            { icon: <Mail className="w-5 h-5 text-amber-400" />,         label: 'Email Us',  sub: 'support@rwatrading.com', color: 'hover:bg-amber-500/10' },
          ].map(item => (
            <button
              key={item.label}
              className={`flex items-center gap-4 w-full px-4 py-4 rounded-2xl transition-all duration-200 active:scale-[0.98] ${item.color}`}
            >
              <div className="w-10 h-10 rounded-xl bg-midnight-800 border border-midnight-700 flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-charcoal-100">{item.label}</p>
                <p className="text-xs text-charcoal-500 mt-0.5">{item.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </BottomSheet>

      {/* Page content */}
      <main
        className="relative"
        style={{
          paddingTop: '64px',
          paddingBottom: 'calc(80px + env(safe-area-inset-bottom))',
        }}
      >
        {children}
      </main>

      {/* Bottom Nav */}
      <BottomNav active={activeTab} onChange={onTabChange} badges={badges} />
    </div>
  );
};

export default PageWrapper;
